import dns from "node:dns";
import pg from "pg";
const { Pool } = pg;
import type { Lead, Milestone, TrackStatus, LeadStatus, LeadSource } from "@/data/mock-data";
import { getDefaultMilestonesForCategory } from "@/data/mock-data";

let pool: pg.Pool | null = null;

export function getNeonPool(): pg.Pool {
  if (pool) return pool;

  const rawUrl =
    process.env["DATABASE_URL_UNPOOLED"] ||
    process.env["DATABASE_URL"] ||
    "";

  if (!rawUrl) {
    throw new Error("[Neon DB] Missing DATABASE_URL environment variable.");
  }

  const u = new URL(rawUrl);

  const poolConfig: any = {
    connectionString: rawUrl,
    ssl: {
      rejectUnauthorized: false,
      servername: u.hostname,
    },
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
    lookup: (hostname: string, options: any, callback: (err: any, address?: any, family?: any) => void) => {
      // First try standard resolve
      dns.resolve4(hostname, (err, addresses) => {
        if (!err && addresses && addresses.length > 0) {
          return callback(null, addresses[0]!, 4);
        }
        // Fallback to public resolvers (8.8.8.8, 1.1.1.1)
        const resolver = new dns.Resolver();
        resolver.setServers(["8.8.8.8", "1.1.1.1"]);
        resolver.resolve4(hostname, (resErr, resAddresses) => {
          if (!resErr && resAddresses && resAddresses.length > 0) {
            return callback(null, resAddresses[0]!, 4);
          }
          // Default fallback
          dns.lookup(hostname, options, callback);
        });
      });
    },
  };

  pool = new Pool(poolConfig);

  return pool;
}

export async function queryNeon<T = any>(text: string, params?: any[]): Promise<T[]> {
  const p = getNeonPool();
  const client = await p.connect();
  try {
    const res = await client.query(text, params);
    return res.rows as T[];
  } finally {
    client.release();
  }
}

/** Helper to map raw Neon row to typed Lead interface */
export function mapNeonRowToLead(row: Record<string, any>): Lead {
  const category = row["category"] || "General Enquiry";
  const rawStatus = row["status"] || "New";

  let vertical: "passport" | "software" | "marketing" = "passport";
  if (row["vertical"]) {
    vertical = row["vertical"];
  } else {
    const catLower = category.toLowerCase();
    if (catLower.includes("web") || catLower.includes("software") || catLower.includes("ai")) {
      vertical = "software";
    } else if (catLower.includes("marketing") || catLower.includes("seo") || catLower.includes("ppc")) {
      vertical = "marketing";
    }
  }

  let status: LeadStatus = "New";
  if (rawStatus === "Contacted") status = "In Contact";
  else if (rawStatus === "Closed") status = "Completed";
  else status = rawStatus as LeadStatus;

  const milestones: Milestone[] =
    Array.isArray(row["milestones"]) && row["milestones"].length > 0
      ? row["milestones"]
      : getDefaultMilestonesForCategory(category);

  const notesText = row["notes"] || "";
  const isSpecial = notesText.includes("SPECIAL ENGAGEMENT REQUEST") || row["priority"] === "High";

  return {
    id: String(row["id"]),
    reference: row["reference"] || `OWS-${Date.now()}`,
    date: row["date"] || new Date().toISOString().split("T")[0]!,
    name: row["name"] || "Client",
    email: row["email"] || "",
    phone: row["phone"] || "",
    category: category,
    vertical: vertical,
    service: row["service"] || "Service Intake",
    source: (row["source"] as LeadSource) || "Form",
    status: status,
    priority: isSpecial ? "High" : "Normal",
    isSpecialRequest: isSpecial,
    engagementModel: row["engagement_model"] || (notesText.match(/SPECIAL ENGAGEMENT REQUEST: \[(.*?)\]/)?.[1] || ""),
    progressPercent: typeof row["progress_percent"] === "number" ? row["progress_percent"] : 45,
    notes: notesText,
    documents: Array.isArray(row["documents"]) ? row["documents"] : [],
    milestones: milestones,
    tracking: {
      governmentForm: {
        status: (row["gov_form_status"] as TrackStatus) || "Not Started",
        ref: row["gov_form_ref"] || "",
      },
      vfs: {
        status: (row["vfs_status"] as TrackStatus) || "Not Started",
        ref: row["vfs_ref"] || "",
      },
      courier: {
        status: (row["courier_status"] as TrackStatus) || "Not Started",
        ref: row["courier_ref"] || "",
      },
    },
  };
}

/** Fetch All Leads Live from Neon PostgreSQL Database */
export async function fetchLeadsFromNeon(): Promise<Lead[]> {
  const rows = await queryNeon<Record<string, any>>(
    "SELECT * FROM public.leads ORDER BY created_at DESC LIMIT 100"
  );
  return rows.map(mapNeonRowToLead);
}

/** Insert a new Lead into Neon */
export async function insertLeadInNeon(lead: Lead): Promise<void> {
  await queryNeon(
    `INSERT INTO public.leads (
      reference, date, name, email, phone, category, vertical, service, source,
      status, priority, is_special_request, engagement_model, progress_percent,
      notes, documents, milestones, gov_form_status, gov_form_ref, vfs_status,
      vfs_ref, courier_status, courier_ref, created_at, updated_at
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14,
      $15, $16, $17, $18, $19, $20, $21, $22, $23, NOW(), NOW()
    )`,
    [
      lead.reference,
      lead.date,
      lead.name,
      lead.email,
      lead.phone,
      lead.category,
      lead.vertical || "passport",
      lead.service,
      lead.source || "Form",
      lead.status,
      lead.priority || "Normal",
      lead.isSpecialRequest || false,
      lead.engagementModel || "",
      lead.progressPercent || 25,
      lead.notes || "",
      JSON.stringify(lead.documents || []),
      JSON.stringify(lead.milestones || []),
      lead.tracking?.governmentForm?.status || "Not Started",
      lead.tracking?.governmentForm?.ref || "",
      lead.tracking?.vfs?.status || "Not Started",
      lead.tracking?.vfs?.ref || "",
      lead.tracking?.courier?.status || "Not Started",
      lead.tracking?.courier?.ref || "",
    ]
  );
}

/** Update an existing Lead in Neon */
export async function updateLeadInNeon(id: string, updates: Partial<Lead>): Promise<void> {
  const fields: string[] = [];
  const values: any[] = [];
  let idx = 1;

  if (updates.status !== undefined) {
    fields.push(`status = $${idx++}`);
    values.push(updates.status);
  }
  if (updates.progressPercent !== undefined) {
    fields.push(`progress_percent = $${idx++}`);
    values.push(updates.progressPercent);
  }
  if (updates.notes !== undefined) {
    fields.push(`notes = $${idx++}`);
    values.push(updates.notes);
  }
  if (updates.milestones !== undefined) {
    fields.push(`milestones = $${idx++}`);
    values.push(JSON.stringify(updates.milestones));
  }
  if (updates.documents !== undefined) {
    fields.push(`documents = $${idx++}`);
    values.push(JSON.stringify(updates.documents));
  }

  if (fields.length === 0) return;

  values.push(id);
  await queryNeon(
    `UPDATE public.leads SET ${fields.join(", ")}, updated_at = NOW() WHERE id = $${idx} OR reference = $${idx}`,
    values
  );
}

/** Delete a Lead from Neon */
export async function deleteLeadFromNeon(id: string): Promise<void> {
  await queryNeon("DELETE FROM public.leads WHERE id = $1 OR reference = $1", [id]);
}

/** Save an Intake application into Neon */
export async function saveIntakeToNeon(payload: Record<string, any>) {
  const trackingId = payload["trackingId"] || `OWS-${Date.now()}`;
  const rows = await queryNeon(
    `INSERT INTO public.intakes (
      tracking_id, user_email, vertical, service_category, service_title,
      applicant_name, phone, departure_date, state, travel_country,
      urgency, status, details, documents, created_at
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, NOW()
    ) RETURNING *`,
    [
      trackingId,
      payload["user_email"] || payload["email"] || null,
      payload["vertical"] || "passport",
      payload["category"] || payload["service_category"] || "general",
      payload["serviceTitle"] || payload["service_title"] || "Service Intake",
      payload["applicantName"] || payload["applicant_name"] || payload["fullName"] || "Client",
      payload["phone"] || null,
      payload["departureDate"] || payload["departure_date"] || null,
      payload["state"] || null,
      payload["travelCountry"] || payload["travel_country"] || null,
      payload["urgency"] || "Standard",
      "Submitted to Embassy",
      payload["notes"] || payload["details"] || "",
      JSON.stringify(payload["documents"] || payload["fileUrls"] || []),
    ]
  );
  return rows[0];
}

/** Save Consultation Booking into Neon */
export async function saveConsultationToNeon(booking: Record<string, any>) {
  const rows = await queryNeon(
    `INSERT INTO public.consultations (
      client_name, email, phone, vertical, date, time_slot, topic, status, notes, created_at
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, NOW()
    ) RETURNING *`,
    [
      booking["name"] || booking["clientName"] || "Client",
      booking["email"] || "",
      booking["phone"] || null,
      booking["vertical"] || "passport",
      booking["date"] || new Date().toISOString().split("T")[0],
      booking["slot"] || booking["timeSlot"] || "09:00 AM CST",
      booking["service"] || booking["topic"] || "Strategy Consultation Call",
      "Confirmed",
      booking["notes"] || "",
    ]
  );
  return rows[0];
}

/** Lookup Lead application in Neon by reference or email */
export async function lookupApplicationFromNeon(query: string): Promise<Lead | null> {
  const clean = query.trim();
  const rows = await queryNeon<Record<string, any>>(
    `SELECT * FROM public.leads 
     WHERE reference ILIKE $1 OR email ILIKE $1 
     ORDER BY created_at DESC LIMIT 1`,
    [`%${clean}%`]
  );
  if (rows && rows.length > 0) {
    return mapNeonRowToLead(rows[0]!);
  }
  return null;
}
