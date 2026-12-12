import { DataSource, type MigrationInterface, type QueryRunner } from "typeorm";
export class PlatformSettings1780000000000 implements MigrationInterface {
  async up(query: QueryRunner) {
    await query.query(`CREATE TABLE platform_setting (
 key text PRIMARY KEY CHECK (key ~ '^[a-z][a-z0-9_.-]*$'),
 value jsonb NOT NULL,
 updated_at timestamptz NOT NULL DEFAULT now()
 )`);
  }
  async down(query: QueryRunner) {
    await query.query("DROP TABLE platform_setting");
  }
}
export function database(url: string) {
  return new DataSource({
    type: "postgres",
    url,
    synchronize: false,
    migrations: [PlatformSettings1780000000000],
    connectTimeoutMS: 3000,
    extra: { options: "-c timezone=UTC -c statement_timeout=3000" },
  });
}
