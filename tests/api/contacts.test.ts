/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, beforeAll } from "vitest";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import handler from "../../api/contacts";

beforeAll(() => {
  process.env.PORTFOLIO_CONTACTS_FILE = join(
    mkdtempSync(join(tmpdir(), "contacts-")),
    "inbound-contacts.json",
  );
  delete process.env.BLOB_READ_WRITE_TOKEN;
  delete process.env.BLOB_STORE_ID;
  delete process.env.VERCEL_OIDC_TOKEN;
  delete process.env.PORTFOLIO_CONTACTS_EXPORT_TOKEN;
});

function mockReq(method: string, body?: unknown, headers: Record<string, string> = {}) {
  const req: any = { method, headers };
  if (body !== undefined) req.body = body;
  return req;
}

function mockRes() {
  const res: any = { statusCode: 0, headers: {} as Record<string, string> };
  res.setHeader = (k: string, v: string) => { res.headers[k] = v; };
  let body = "";
  res.end = (b: string) => { body = b; };
  Object.defineProperty(res, "body", { get: () => body });
  return res;
}

describe("POST /api/contacts", () => {
  it("rejects non-POST/GET methods", async () => {
    const res = mockRes();
    await handler(mockReq("PUT"), res);
    expect(res.statusCode).toBe(405);
  });

  it("requires name, valid email, message", async () => {
    const res = mockRes();
    await handler(mockReq("POST", { name: "", email: "bad", message: "" }), res);
    expect(res.statusCode).toBe(400);
  });

  it("silently accepts honeypot submissions", async () => {
    const res = mockRes();
    await handler(
      mockReq("POST", {
        name: "Bot",
        email: "bot@example.test",
        message: "spam",
        company_website: "http://spam.test",
      }),
      res,
    );
    expect(res.statusCode).toBe(202);
  });

  it("records a valid submission", async () => {
    const res = mockRes();
    await handler(
      mockReq("POST", {
        name: "Test User",
        email: "test@example.test",
        message: "hello",
      }),
      res,
    );
    expect(res.statusCode).toBe(201);
    const payload = JSON.parse(res.body);
    expect(payload.ok).toBe(true);
    expect(payload.status).toBe("discovered");
  });
});

describe("GET /api/contacts", () => {
  it("returns 503 when export token is not configured", async () => {
    const res = mockRes();
    await handler(mockReq("GET", undefined, {}), res);
    expect(res.statusCode).toBe(503);
  });
});
