import dns from "node:dns";
import fs from "node:fs";
import path from "node:path";
import pg from "pg";
const { Client } = pg;

const rawUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
const u = new URL(rawUrl);

async function run() {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
  const ips = await dns.promises.resolve4(u.hostname);
  console.log(`Connecting to Neon (${u.hostname} -> ${ips[0]})...`);

  const client = new Client({
    host: ips[0],
    port: parseInt(u.port || "5432", 10),
    user: decodeURIComponent(u.username),
    password: decodeURIComponent(u.password),
    database: u.pathname.replace(/^\//, ""),
    ssl: {
      rejectUnauthorized: false,
      servername: u.hostname,
    },
  });

  await client.connect();
  console.log("✅ Connected to Neon database successfully!");

  console.log("Reading scripts/neon-migration.sql...");
  const sqlContent = fs.readFileSync(path.join(process.cwd(), "scripts/neon-migration.sql"), "utf-8");

  console.log("Executing complete schema & seed migration...");
  await client.query(sqlContent);
  console.log("🎉 Complete Neon schema & seed applied successfully!");

  // Verify created tables
  const tables = await client.query(`
    SELECT table_name 
    FROM information_schema.tables 
    WHERE table_schema = 'public' 
    ORDER BY table_name;
  `);
  console.log("Public tables in Neon:", tables.rows.map(r => r.table_name));

  // Verify leads count
  const leads = await client.query("SELECT COUNT(*) FROM public.leads");
  console.log("Total leads in Neon:", leads.rows[0].count);

  // Verify service catalog count
  const catalog = await client.query("SELECT COUNT(*) FROM public.service_catalog");
  console.log("Total services in catalog:", catalog.rows[0].count);

  await client.end();
}

run().catch((err) => {
  console.error("❌ Schema application failed:", err);
  process.exit(1);
});
