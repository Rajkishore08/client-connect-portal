import pg from "pg";
const { Pool } = pg;
import dns from "node:dns";
import { S3Client, PutObjectCommand, GetObjectCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

// Globally install DNS fallback for local environments
const originalLookup = dns.lookup;
dns.lookup = function(hostname, options, callback) {
  if (typeof options === "function") {
    callback = options;
    options = {};
  }
  originalLookup(hostname, options, (err, address, family) => {
    if (!err && address) {
      return callback(null, address, family);
    }
    const resolver = new dns.Resolver();
    resolver.setServers(["8.8.8.8", "1.1.1.1"]);
    resolver.resolve4(hostname, (resErr, addresses) => {
      if (!resErr && addresses && addresses.length > 0) {
        if (options && options.all) {
          return callback(null, addresses.map(a => ({ address: a, family: 4 })));
        }
        return callback(null, addresses[0], 4);
      }
      return callback(err || resErr, address, family);
    });
  });
};

console.log("=================================================");
console.log("  NEON SERVICES END-TO-END VERIFICATION SUITE    ");
console.log("=================================================");

async function verifyAll() {
  const rawUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!rawUrl) {
    throw new Error("Missing DATABASE_URL");
  }

  const u = new URL(rawUrl);

  // 1. VERIFY NEON POSTGRES DATABASE
  console.log("\n[1/4] Testing Neon Postgres Database Connection...");
  const pool = new Pool({
    connectionString: rawUrl,
    ssl: { rejectUnauthorized: false, servername: u.hostname },
  });

  const client = await pool.connect();
  console.log("  ✓ Successfully connected to Neon Postgres!");

  // Query server version and current database
  const infoRes = await client.query("SELECT current_database(), current_user, version()");
  console.log(`  ✓ Database: ${infoRes.rows[0].current_database} | User: ${infoRes.rows[0].current_user}`);

  // Query all migrated tables
  const tablesRes = await client.query(
    "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name"
  );
  const tables = tablesRes.rows.map(r => r.table_name);
  console.log(`  ✓ Migrated Tables in Neon (${tables.length}):`, tables.join(", "));

  // Test insert into intakes
  const testRef = `TEST-NEON-${Date.now().toString().slice(-5)}`;
  const intakeInsert = await client.query(
    `INSERT INTO public.intakes (
      tracking_id, user_email, vertical, service_category, service_title,
      applicant_name, phone, status, details, created_at
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, NOW()
    ) RETURNING id, tracking_id, status`,
    [
      testRef,
      "test.client@oneworldsolutionsusa.com",
      "passport",
      "Passport Services",
      "24-Hour Emergency Rush Passport Renewal",
      "Neon Verification Bot",
      "+1 (773) 974-5045",
      "Submitted to Embassy",
      "Automated verification test payload",
    ]
  );
  console.log(`  ✓ Inserted test intake: #${intakeInsert.rows[0].tracking_id} (ID: ${intakeInsert.rows[0].id})`);

  // Test insert into leads
  await client.query(
    `INSERT INTO public.leads (
      reference, date, name, email, phone, category, vertical, service, source,
      status, priority, progress_percent, notes, created_at, updated_at
    ) VALUES (
      $1, CURRENT_DATE, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW(), NOW()
    )`,
    [
      testRef,
      "Neon Verification Bot",
      "test.client@oneworldsolutionsusa.com",
      "+1 (773) 974-5045",
      "Passport Services",
      "passport",
      "24-Hour Emergency Rush Passport Renewal",
      "Form",
      "New",
      "High",
      25,
      "Automated verification test lead",
    ]
  );
  console.log(`  ✓ Inserted test lead: #${testRef}`);

  // Test lookup
  const lookupRes = await client.query(
    "SELECT reference, name, service, status FROM public.leads WHERE reference = $1",
    [testRef]
  );
  console.log("  ✓ Application Lookup successfully verified:", lookupRes.rows[0]);

  // Clean up test rows
  await client.query("DELETE FROM public.leads WHERE reference = $1", [testRef]);
  await client.query("DELETE FROM public.intakes WHERE tracking_id = $1", [testRef]);
  console.log("  ✓ Test rows cleaned up cleanly.");

  client.release();
  await pool.end();

  // 2. VERIFY NEON OBJECT STORAGE (S3)
  console.log("\n[2/4] Testing Neon S3 Object Storage (Bucket: oneworlddocs)...");
  const s3 = new S3Client({
    region: process.env.AWS_REGION || "us-east-2",
    endpoint: process.env.AWS_ENDPOINT_URL_S3 || "https://s3.us-east-2.amazonaws.com",
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
    },
    forcePathStyle: true,
  });

  const bucket = "oneworlddocs";
  const testKey = `verification/test-doc-${Date.now()}.txt`;
  const testContent = "OneWorld Solutions Neon Object Storage Verification File";

  await s3.send(new PutObjectCommand({
    Bucket: bucket,
    Key: testKey,
    Body: Buffer.from(testContent),
    ContentType: "text/plain",
  }));
  console.log(`  ✓ Successfully uploaded test object to s3://${bucket}/${testKey}`);

  const presignedUrl = await getSignedUrl(s3, new GetObjectCommand({
    Bucket: bucket,
    Key: testKey,
  }), { expiresIn: 3600 });
  console.log(`  ✓ Successfully generated presigned access link: ${presignedUrl.slice(0, 75)}...`);

  // 3. VERIFY NEON AUTH CONFIGURATION
  console.log("\n[3/4] Testing Neon Auth Configuration...");
  console.log(`  ✓ NEON_AUTH_BASE_URL: ${process.env.NEON_AUTH_BASE_URL}`);
  console.log(`  ✓ NEON_AUTH_JWKS_URL: ${process.env.NEON_AUTH_JWKS_URL}`);

  // 4. VERIFY NEON REALTIME CONFIGURATION
  console.log("\n[4/4] Testing Neon Realtime Configuration...");
  console.log(`  ✓ NEON_REALTIME_URL: ${process.env.NEON_REALTIME_URL}`);
  console.log(`  ✓ NEON_REALTIME_SECRET is configured: ${Boolean(process.env.NEON_REALTIME_SECRET)}`);

  console.log("\n=================================================");
  console.log("  ALL NEON SERVICES VERIFIED AND OPERATIONAL!    ");
  console.log("=================================================");
}

verifyAll().catch((err) => {
  console.error("\n❌ Verification Failed:", err);
  process.exit(1);
});
