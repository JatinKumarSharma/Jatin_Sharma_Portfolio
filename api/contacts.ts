import { del, get, list, put } from "@vercel/blob";
import { createHash, randomUUID, timingSafeEqual } from "node:crypto";
import { promises as fs } from "node:fs";
import { dirname, resolve } from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";

type RequestLike = IncomingMessage & { body?: unknown };
type ResponseLike = ServerResponse;

type ContactRecord = {
  id: string;
  received_at: string;
  source: string;
  status: "discovered";
  scope: { client_id: string; company_id: string };
  contact: { name: string; email: string; company: string; role: string };
  message: string;
  consent: { submitted: boolean; source: string };
};

type ContactStore = {
  schema_version: 1;
  records: ContactRecord[];
};

type BlobStream = NonNullable<Awaited<ReturnType<typeof get>>>["stream"];

const MAX_BODY_BYTES = 16_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const CONTACT_BLOB_PREFIX = "portfolio-contacts";
const requestWindows = new Map<string, number[]>();

function blobStoreEnabled(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
      (process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN),
  );
}

function blobPath(id: string): string {
  return `${CONTACT_BLOB_PREFIX}/${id}.json`;
}

function contactsFilePath(): string {
  const configured = process.env.PORTFOLIO_CONTACTS_FILE;
  if (configured) return resolve(configured);
  if (process.env.VERCEL) return resolve("/tmp/inbound-contacts.json");
  return resolve(process.cwd(), "data", "inbound-contacts.json");
}

function send(res: ResponseLike, status: number, body: unknown): void {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

function safeEqual(supplied: string, expected: string): boolean {
  const a = Buffer.from(supplied);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function clientKey(req: RequestLike): string {
  const forwarded = req.headers["x-forwarded-for"];
  const value = Array.isArray(forwarded)
    ? forwarded[0] ?? "anonymous"
    : forwarded?.split(",")[0]?.trim() || "anonymous";
  return createHash("sha256").update(value).digest("hex").slice(0, 24);
}

async function rateLimited(key: string): Promise<boolean> {
  const now = Date.now();
  let recent: number[] = [];

  if (blobStoreEnabled()) {
    try {
      const result = await get(`portfolio-rate-limits/${key}.json`, {
        access: "private",
        useCache: false,
      });
      if (result && result.statusCode === 200 && result.stream) {
        const parsed: unknown = JSON.parse(await streamToString(result.stream));
        if (Array.isArray(parsed)) {
          recent = parsed.filter((value): value is number => typeof value === "number");
        }
      }
    } catch {
      recent = [];
    }
  } else {
    recent = requestWindows.get(key) ?? [];
  }

  recent = recent.filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    if (!blobStoreEnabled()) requestWindows.set(key, recent);
    return true;
  }

  recent.push(now);
  if (blobStoreEnabled()) {
    await put(`portfolio-rate-limits/${key}.json`, JSON.stringify(recent), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
    });
  } else {
    requestWindows.set(key, recent);
  }
  return false;
}

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

async function readBody(req: RequestLike): Promise<unknown> {
  if (req.body !== undefined) {
    const serialized =
      typeof req.body === "string" ? req.body : JSON.stringify(req.body);
    if (Buffer.byteLength(serialized, "utf8") > MAX_BODY_BYTES) {
      throw new Error("body_too_large");
    }
    return req.body;
  }
  const chunks: Buffer[] = [];
  let total = 0;
  for await (const chunk of req) {
    const buffer = Buffer.from(chunk);
    total += buffer.byteLength;
    if (total > MAX_BODY_BYTES) throw new Error("body_too_large");
    chunks.push(buffer);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

async function streamToString(stream: BlobStream): Promise<string> {
  if (!stream) return "";
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let output = "";

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) output += decoder.decode(value, { stream: true });
  }

  return output + decoder.decode();
}

function isContactRecord(value: unknown): value is ContactRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<ContactRecord>;
  return (
    typeof record.id === "string" &&
    typeof record.received_at === "string" &&
    typeof record.message === "string" &&
    !!record.contact &&
    typeof record.contact.name === "string" &&
    typeof record.contact.email === "string"
  );
}

async function readLocalStore(filePath: string): Promise<ContactStore> {
  try {
    const parsed: unknown = JSON.parse(await fs.readFile(filePath, "utf8"));
    if (
      !parsed ||
      typeof parsed !== "object" ||
      !Array.isArray((parsed as ContactStore).records)
    ) {
      throw new Error("invalid contact store");
    }
    return {
      schema_version: 1,
      records: (parsed as ContactStore).records,
    };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return { schema_version: 1, records: [] };
    }
    throw error;
  }
}

async function readBlobStore(): Promise<ContactStore> {
  const records: ContactRecord[] = [];
  let cursor: string | undefined;

  do {
    const page = await list({
      prefix: `${CONTACT_BLOB_PREFIX}/`,
      cursor,
      limit: 1000,
    });

    for (const blob of page.blobs) {
      if (!blob.pathname.endsWith(".json")) continue;

      try {
        const result = await get(blob.url, {
          access: "private",
          useCache: false,
        });
        if (!result || result.statusCode !== 200 || !result.stream) continue;

        const parsed: unknown = JSON.parse(await streamToString(result.stream));
        if (isContactRecord(parsed)) records.push(parsed);
      } catch {
        // Skip an unreadable or malformed blob rather than failing the export.
      }
    }

    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  records.sort((a, b) => a.received_at.localeCompare(b.received_at));
  return { schema_version: 1, records };
}

async function readStore(filePath: string): Promise<ContactStore> {
  if (blobStoreEnabled()) return readBlobStore();
  return readLocalStore(filePath);
}

async function appendLocalRecord(
  filePath: string,
  record: ContactRecord,
): Promise<void> {
  const store = await readLocalStore(filePath);
  store.records.push(record);
  await fs.mkdir(dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(tempPath, `${JSON.stringify(store, null, 2)}\n`, {
      encoding: "utf8",
      mode: 0o600,
    });
    await fs.rename(tempPath, filePath);
  } catch (error) {
    await fs.unlink(tempPath).catch(() => undefined);
    throw error;
  }
}

async function appendRecord(
  filePath: string,
  record: ContactRecord,
): Promise<void> {
  if (blobStoreEnabled()) {
    await put(blobPath(record.id), JSON.stringify(record), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
    });
    return;
  }

  await appendLocalRecord(filePath, record);
}

export default async function handler(req: RequestLike, res: ResponseLike) {
  const method = req.method?.toUpperCase();

  if (method === "GET") {
    const expected = process.env.PORTFOLIO_CONTACTS_EXPORT_TOKEN;
    if (!expected) {
      send(res, 503, { error: "Structured export is not configured." });
      return;
    }
    const supplied = req.headers["x-portfolio-export-token"];
    if (typeof supplied !== "string" || !safeEqual(supplied, expected)) {
      send(res, 401, { error: "Export token rejected." });
      return;
    }
    try {
      send(res, 200, await readStore(contactsFilePath()));
    } catch {
      send(res, 500, { error: "Structured export unavailable." });
    }
    return;
  }

  if (method === "DELETE") {
    const expected = process.env.PORTFOLIO_CONTACTS_EXPORT_TOKEN;
    if (!expected) {
      send(res, 503, { error: "Structured export is not configured." });
      return;
    }
    const supplied = req.headers["x-portfolio-export-token"];
    if (typeof supplied !== "string" || !safeEqual(supplied, expected)) {
      send(res, 401, { error: "Export token rejected." });
      return;
    }

    const url = new URL(req.url ?? "/", "http://localhost");
    const id = url.searchParams.get("id");
    const olderThanDays = Number(url.searchParams.get("older_than_days") ?? "30");

    try {
      if (id) {
        await del(blobPath(id));
        send(res, 200, { ok: true, deleted: 1 });
        return;
      }

      if (!blobStoreEnabled()) {
        send(res, 501, { error: "Cleanup requires durable blob storage." });
        return;
      }

      const cutoff = Date.now() - olderThanDays * 24 * 60 * 60 * 1000;
      const ids: string[] = [];
      let cursor: string | undefined;
      do {
        const page = await list({
          prefix: `${CONTACT_BLOB_PREFIX}/`,
          cursor,
          limit: 1000,
        });
        for (const blob of page.blobs) {
          try {
            const result = await get(blob.url, {
              access: "private",
              useCache: false,
            });
            if (!result || result.statusCode !== 200 || !result.stream) continue;
            const parsed: unknown = JSON.parse(await streamToString(result.stream));
            if (
              isContactRecord(parsed) &&
              Date.parse(parsed.received_at) < cutoff
            ) {
              ids.push(parsed.id);
            }
          } catch {
            // Skip unreadable blobs.
          }
        }
        cursor = page.hasMore ? page.cursor : undefined;
      } while (cursor);

      if (ids.length > 0) {
        await del(ids.map(blobPath));
      }
      send(res, 200, { ok: true, deleted: ids.length });
    } catch {
      send(res, 500, { error: "Cleanup unavailable." });
    }
    return;
  }

  if (method !== "POST") {
    res.setHeader("Allow", "GET, POST, DELETE");
    send(res, 405, { error: "Method not allowed." });
    return;
  }

  const declaredLength = Number(req.headers["content-length"] ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    send(res, 413, { error: "Submission is too large." });
    return;
  }

  if (await rateLimited(clientKey(req))) {
    send(res, 429, { error: "Too many submissions. Try again later." });
    return;
  }

  let payload: unknown;
  try {
    payload = await readBody(req);
  } catch (error) {
    if (error instanceof Error && error.message === "body_too_large") {
      send(res, 413, { error: "Submission is too large." });
      return;
    }
    send(res, 400, { error: "Submission must be valid JSON." });
    return;
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    send(res, 400, { error: "Submission must be an object." });
    return;
  }

  const input = payload as Record<string, unknown>;
  const name = text(input.name, 120);
  const email = text(input.email, 254);
  const message = text(input.message, 4000);
  const company = text(input.company, 120);
  const role = text(input.role, 120);
  const honeypot = text(input.company_website, 200);

  if (honeypot) {
    send(res, 202, { ok: true });
    return;
  }

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    send(res, 400, {
      error: "Name, a valid email address, and a message are required.",
    });
    return;
  }

  const record: ContactRecord = {
    id: `inb_${randomUUID()}`,
    received_at: new Date().toISOString(),
    source: "portfolio-contact-form",
    status: "discovered",
    scope: { client_id: "portfolio", company_id: "portfolio-inbound" },
    contact: { name, email, company, role },
    message,
    consent: { submitted: true, source: "portfolio-contact-form" },
  };

  try {
    await appendRecord(contactsFilePath(), record);
    console.info("contact_submission_recorded", {
      id: record.id,
      received_at: record.received_at,
    });
  } catch (error) {
    console.error("contact_submission_failed", {
      id: record.id,
      error: error instanceof Error ? error.message : String(error),
    });
    send(res, 500, { error: "Submission could not be recorded." });
    return;
  }

  send(res, 201, {
    ok: true,
    id: record.id,
    received_at: record.received_at,
    status: record.status,
  });
}
