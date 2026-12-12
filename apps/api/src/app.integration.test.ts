import { afterAll, beforeAll, expect, it } from "vitest";
import type { INestApplication } from "@nestjs/common";
import type { AddressInfo } from "node:net";
import { createApp } from "./app";
import { database } from "./database";
import { env } from "./env";
let app: INestApplication;
let url: string;
beforeAll(async () => {
  const config = env({ ...process.env, APP_ENV: "test" });
  const source = await database(config.databaseUrl).initialize();
  try {
    await source.runMigrations();
  } finally {
    await source.destroy();
  }
  app = await createApp(config);
  await app.listen(0, "127.0.0.1");
  url =
    "http://127.0.0.1:" + (app.getHttpServer().address() as AddressInfo).port;
}, 15000);
afterAll(async () => {
  await app?.close();
});
it("serves liveness and verifies migrated PostgreSQL in readiness", async () => {
  expect(await (await fetch(url + "/v1/health")).json()).toEqual({
    status: "ok",
  });
  expect(await (await fetch(url + "/v1/ready")).json()).toEqual({
    status: "ready",
  });
});
it("rejects unknown routes and denies CORS to untrusted origins", async () => {
  const response = await fetch(url + "/v1/owner", {
    headers: { origin: "https://untrusted.invalid" },
  });
  expect(response.status).toBe(404);
  expect(response.headers.get("access-control-allow-origin")).toBeNull();
  expect(response.headers.get("x-content-type-options")).toBe("nosniff");
});
