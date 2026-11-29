/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect } from "vitest";
import handler from "../../api/health";

function mockRes() {
  const res: any = { statusCode: 0, headers: {} as Record<string, string> };
  res.setHeader = (k: string, v: string) => { res.headers[k] = v; };
  let body = "";
  res.end = (b: string) => { body = b; };
  Object.defineProperty(res, "body", { get: () => body });
  return res;
}

describe("GET /api/health", () => {
  it("returns 200 with status ok", async () => {
    const req: any = { method: "GET" };
    const res = mockRes();
    await handler(req, res);
    expect(res.statusCode).toBe(200);
    const payload = JSON.parse(res.body);
    expect(payload.status).toBe("ok");
    expect(payload.service).toBe("jatin-sharma-portfolio");
    expect(typeof payload.checks.blob_configured).toBe("boolean");
    expect(typeof payload.checks.export_configured).toBe("boolean");
  });
});
