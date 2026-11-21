import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Test direct HTTPS POST to Neon SQL endpoint
const host = "ep-fancy-cell-bdzcf2ah.c-8.us-east-2.aws.neon.tech";
const password = "npg_kL3KT5vNYERD";
const user = "neondb_owner";
const db = "neondb";

async function testFetch() {
  const url = `https://${host}/sql`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Neon-Connection-String": `postgresql://${user}:${password}@${host}/${db}?sslmode=require`,
      },
      body: JSON.stringify({ query: "SELECT 1 as connected, current_database() as db" }),
    });
    const data = await res.json();
    console.log("Neon HTTP query result:", data);
  } catch (err) {
    console.error("Fetch error:", err);
  }
}

testFetch();

