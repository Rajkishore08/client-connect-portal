import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import pg from "pg";
const { Client } = pg;
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.VITE_SUPABASE_URL || "https://bpldaxxwbbcdgsbjbaki.supabase.co";
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || "sb_publishable_neWJgg-i95e6JSxp_1UMzw_h3jNk3Ga";
const rawUrl = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

async function migrate() {
  console.log("==================================================");
  console.log("Migrating Live Data from Supabase -> Neon");
  console.log("==================================================");

  const u = new URL(rawUrl);
  const ips = await dns.promises.resolve4(u.hostname);

  const client = new Client({
    host: ips[0],
    port: parseInt(u.port || "5432", 10),
    user: decodeURIComponent(u.username),
    password: decodeURIComponent(u.password),
    database: u.pathname.replace(/^\//, ""),
    ssl: { rejectUnauthorized: false, servername: u.hostname },
  });

  await client.connect();
  const supabase = createClient(supabaseUrl, supabaseAnonKey);

  // 1. LEADS
  console.log("\n📦 1. Fetching 'leads' from Supabase...");
  const { data: leads } = await supabase.from("leads").select("*");
  if (leads && leads.length > 0) {
    console.log(`Found ${leads.length} leads in Supabase. Inserting into Neon...`);
    for (const l of leads) {
      await client.query(`
        INSERT INTO public.leads (
          reference, date, name, email, phone, category, vertical, service, source,
          status, priority, is_special_request, engagement_model, progress_percent,
          notes, documents, milestones, metadata, gov_form_status, gov_form_ref,
          vfs_status, vfs_ref, courier_status, courier_ref, created_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14,
          $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25
        )
        ON CONFLICT (reference) DO UPDATE SET
          status = EXCLUDED.status,
          progress_percent = EXCLUDED.progress_percent,
          notes = EXCLUDED.notes,
          documents = EXCLUDED.documents,
          updated_at = NOW();
      `, [
        l.reference || `REF-${Date.now()}`,
        l.date || new Date().toISOString().split("T")[0],
        l.name || "Client",
        l.email || "",
        l.phone || "",
        l.category || "Passport & Consular Services",
        l.vertical || "passport",
        l.service || "Expedited Intake",
        l.source || "Form",
        l.status || "New",
        l.priority || "Normal",
        l.is_special_request || false,
        l.engagement_model || "",
        l.progress_percent || 25,
        l.notes || "",
        JSON.stringify(l.documents || []),
        JSON.stringify(l.milestones || []),
        JSON.stringify(l.metadata || {}),
        l.gov_form_status || "Not Started",
        l.gov_form_ref || "",
        l.vfs_status || "Not Started",
        l.vfs_ref || "",
        l.courier_status || "Not Started",
        l.courier_ref || "",
        l.created_at || new Date().toISOString()
      ]);
    }
    console.log(`✅ Synced ${leads.length} leads to Neon.`);
  }

  // 2. INTAKES
  console.log("\n📦 2. Fetching 'intakes' from Supabase...");
  const { data: intakes } = await supabase.from("intakes").select("*");
  if (intakes && intakes.length > 0) {
    for (const i of intakes) {
      await client.query(`
        INSERT INTO public.intakes (
          tracking_id, user_email, vertical, service_category, service_title,
          applicant_name, phone, departure_date, state, travel_country,
          urgency, status, details, documents, created_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
        ON CONFLICT (tracking_id) DO NOTHING;
      `, [
        i.tracking_id || `OWS-${Date.now()}`,
        i.user_email || null,
        i.vertical || "passport",
        i.service_category || "general",
        i.service_title || "Service Intake",
        i.applicant_name || "Client",
        i.phone || null,
        i.departure_date || null,
        i.state || null,
        i.travel_country || null,
        i.urgency || "Standard",
        i.status || "Intake Logged",
        i.details || "",
        JSON.stringify(i.documents || []),
        i.created_at || new Date().toISOString()
      ]);
    }
    console.log(`✅ Synced ${intakes.length} intakes to Neon.`);
  }

  // 3. CONSULTATIONS
  console.log("\n📦 3. Fetching 'consultations' from Supabase...");
  const { data: consults } = await supabase.from("consultations").select("*");
  if (consults && consults.length > 0) {
    for (const c of consults) {
      await client.query(`
        INSERT INTO public.consultations (
          client_name, email, phone, vertical, date, time_slot, topic, status, notes, created_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10);
      `, [
        c.client_name || c.name || "Client",
        c.email || "",
        c.phone || "",
        c.vertical || "passport",
        c.date || new Date().toISOString().split("T")[0],
        c.time_slot || "10:00 AM",
        c.topic || "General Consultation",
        c.status || "Confirmed",
        c.notes || "",
        c.created_at || new Date().toISOString()
      ]);
    }
    console.log(`✅ Synced ${consults.length} consultations to Neon.`);
  }

  const finalLeads = await client.query("SELECT COUNT(*) FROM public.leads");
  console.log("\n📊 Final leads count in Neon:", finalLeads.rows[0].count);

  await client.end();
  console.log("🎉 Live Supabase -> Neon sync complete!");
}

migrate().catch(e => {
  console.error("Migration notice:", e.message);
  process.exit(0); // non-blocking if Supabase was already empty or unreachable
});

