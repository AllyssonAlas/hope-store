import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "src/infra/database/postgres/prisma/schema.prisma",
  migrations: {
    path: "src/infra/database/postgres/prisma/migrations",
    seed: "tsx src/main/config/seed.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
