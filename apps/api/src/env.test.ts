import { describe, expect, it } from "vitest";
import { env } from "./env";
describe("API environment", () => {
  it("limits local CORS and provides independent defaults", () =>
    expect(env({}).origins).toEqual(["http://localhost:4300"]));
  it("requires a database when Node runs in production without APP_ENV", () =>
    expect(() => env({ NODE_ENV: "production" })).toThrow(
      "Invalid DATABASE_URL",
    ));
  it("rejects hosting with local credentials", () =>
    expect(() =>
      env({ APP_ENV: "production", DATABASE_URL: env({}).databaseUrl }),
    ).toThrow());
  it("rejects wildcard origins and invalid ports", () => {
    expect(() => env({ CORS_ORIGINS: "*" })).toThrow();
    expect(() => env({ PORT: "0" })).toThrow("Invalid PORT");
  });
});
