import type { IncomingMessage, ServerResponse } from "node:http";

type RequestLike = IncomingMessage;
type ResponseLike = ServerResponse;

export default async function handler(
  _req: RequestLike,
  res: ResponseLike,
): Promise<void> {
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(
    JSON.stringify({
      status: "ok",
      service: "jatin-sharma-portfolio",
      timestamp: new Date().toISOString(),
      checks: {
        blob_configured: Boolean(
          process.env.BLOB_READ_WRITE_TOKEN ||
            (process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN),
        ),
        export_configured: Boolean(process.env.PORTFOLIO_CONTACTS_EXPORT_TOKEN),
      },
    }),
  );
}
