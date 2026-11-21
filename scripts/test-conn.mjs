import { neon } from "@neondatabase/serverless";

const connStr = "postgresql://neondb_owner:npg_kL3KT5vNYERD@ep-fancy-cell-bdzcf2ah.c-8.us-east-2.aws.neon.tech/neondb?sslmode=require";
const sql = neon(connStr);

async function test() {
  try {
    const res = await sql`SELECT 1 as connected, current_database() as db, version()`;
    console.log("Connected successfully:", res);
  } catch (e) {
    console.error("Connection failed:", e);
  }
}

test();

