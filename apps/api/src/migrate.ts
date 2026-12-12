import { database } from "./database";
import { env } from "./env";
async function migrate() {
  const source = await database(env().databaseUrl).initialize();
  try {
    for (const migration of await source.runMigrations())
      console.log(migration.name);
  } finally {
    await source.destroy();
  }
}
migrate().catch(() => {
  console.error("Migration failed");
  process.exitCode = 1;
});
