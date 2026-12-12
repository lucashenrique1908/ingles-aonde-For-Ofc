export function webEnvironment(
  input: Partial<Record<"SITE_ENV" | "SITE_URL" | "API_URL", string>> = {
    SITE_ENV: process.env.SITE_ENV,
    SITE_URL: process.env.SITE_URL,
    API_URL: process.env.API_URL,
  },
) {
  const stage = input.SITE_ENV ?? "development";
  if (!["development", "test", "demo", "production"].includes(stage))
    throw new Error("Invalid SITE_ENV");
  function origin(value: string | undefined, key: string, secure: boolean) {
    if (!value) return undefined;
    const url = new URL(value);
    if (
      !["http:", "https:"].includes(url.protocol) ||
      (secure && url.protocol !== "https:") ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    )
      throw new Error("Invalid " + key);
    return url.origin;
  }
  const siteUrl = origin(
    input.SITE_URL,
    "SITE_URL",
    stage === "production" || stage === "demo",
  );
  return {
    stage,
    siteUrl,
    indexable: stage === "production" && Boolean(siteUrl),
    apiUrl: origin(
      input.API_URL,
      "API_URL",
      stage === "demo" || stage === "production",
    ),
  };
}
