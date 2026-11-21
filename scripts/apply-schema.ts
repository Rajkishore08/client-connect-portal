import { neon } from "@neondatabase/serverless";
import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";

dotenv.config();

const databaseUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error("Missing DATABASE_URL");
  process.exit(1);
}

const sql = neon(databaseUrl);

async function run() {
  console.log("Reading scripts/neon-migration.sql...");
  const sqlContent = fs.readFileSync(path.join(process.cwd(), "scripts/neon-migration.sql"), "utf-8");

  console.log("Executing migration against Neon database...");
  // Split statements or execute raw query
  // For neon serverless HTTP, executing multi-statement or transactions works directly
  try {
    await sql(sqlContent);
    console.log("✅ Successfully applied neon-migration.sql to Neon Postgres!");
  } catch (err: any) {
    console.error("❌ Migration error:", err.message);
    process.exit(1);
  }
}

run();

