import { createApp } from "./app";
import { env } from "./env";
async function start() {
  const config = env({
    ...process.env,
    APP_ENV:
      process.env.APP_ENV ??
      process.env.NODE_ENV ??
      (process.argv.includes("--development") ? "development" : "production"),
  });
  const app = await createApp(config);
  await app.listen(config.port);
}
start().catch(() => {
  console.error("API startup failed");
  process.exitCode = 1;
});
