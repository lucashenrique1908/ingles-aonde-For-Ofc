const localDatabase =
  "postgresql://education:local-development-only@127.0.0.1:55432/education";
export function env(input: NodeJS.ProcessEnv = process.env) {
  const stage = input.APP_ENV ?? input.NODE_ENV ?? "development";
  if (!["development", "test", "demo", "production"].includes(stage))
    throw new Error("Invalid APP_ENV");
  const local = stage === "development" || stage === "test";
  const port = Number(input.PORT ?? 4301);
  if (!Number.isInteger(port) || port < 1 || port > 65535)
    throw new Error("Invalid PORT");
  const databaseUrl = input.DATABASE_URL || (local ? localDatabase : "");
  if (!/^postgres(?:ql)?:\/\//.test(databaseUrl))
    throw new Error("Invalid DATABASE_URL");
  const database = new URL(databaseUrl);
  if (
    !local &&
    (!database.password ||
      database.password === "local-development-only" ||
      !["require", "verify-full"].includes(
        database.searchParams.get("sslmode") ?? "",
      ))
  )
    throw new Error("Hosted database requires credentials and TLS");
  const origins = (input.CORS_ORIGINS ?? (local ? "http://localhost:4300" : ""))
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  if (
    origins.some((origin) => {
      const url = new URL(origin);
      return (
        url.origin !== origin ||
        !(local
          ? ["http:", "https:"].includes(url.protocol)
          : url.protocol === "https:")
      );
    })
  )
    throw new Error("Invalid CORS_ORIGINS");
  return {
    stage,
    port,
    databaseUrl,
    origins,
    swagger: stage === "development",
  };
}
