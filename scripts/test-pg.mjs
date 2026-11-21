import dns from "node:dns";
import pg from "pg";
const { Client } = pg;

// Parse DATABASE_URL_UNPOOLED from env
const rawUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
const u = new URL(rawUrl);

async function run() {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
  const ips = await dns.promises.resolve4(u.hostname);
  console.log(`Resolved ${u.hostname} via 8.8.8.8 ->`, ips);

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

  try {
    await client.connect();
    console.log("✅ CONNECTED TO NEON POSTGRESQL DIRECTLY!");
    const res = await client.query("SELECT 1 as connected, current_database() as db, version()");
    console.log("DB query result:", res.rows[0]);
    await client.end();
  } catch (err) {
    console.error("Connection failed:", err);
  }
}

run();
