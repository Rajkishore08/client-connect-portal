import { createAPIFileRoute } from "@tanstack/react-start/server";
import { lookupApplicationFromNeon } from "@/lib/neon-db";

// In-memory rate limiting cache: max 30 requests per IP per 1-minute window
const rateLimitMap = new Map<string, { count: number; expiresAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || entry.expiresAt < now) {
    rateLimitMap.set(ip, { count: 1, expiresAt: now + 60 * 1000 });
    return false;
  }

  if (entry.count >= 30) {
    return true;
  }

  entry.count += 1;
  return false;
}

function sanitizeInput(text: string): string {
  if (!text || typeof text !== "string") return "";
  return text
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/<[^>]+>/g, "")
    .trim()
    .slice(0, 800);
}

export const APIRoute = createAPIFileRoute("/api/chat")({
  POST: async ({ request }: { request: Request }) => {
    try {
      const clientIp =
        request.headers.get("x-forwarded-for") ||
        request.headers.get("x-real-ip") ||
        "anonymous-client";

      if (isRateLimited(clientIp)) {
        return new Response(
          JSON.stringify({
            reply:
              "Rate limit reached. Please wait a minute or message our Chicago desk directly on WhatsApp at **+1 (773) 974-5045**.",
          }),
          { status: 429, headers: { "Content-Type": "application/json" } }
        );
      }

      const body = await request.json();
      const rawMessage = body.message;
      const vertical = (body.vertical || "passport") as "passport" | "software" | "marketing";

      const message = sanitizeInput(rawMessage);
      if (!message) {
        return new Response(
          JSON.stringify({ reply: "Please enter a valid message." }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      }

      const text = message.toLowerCase();

      // =========================================================================
      // 1. LIVE TRACKING LOOKUP DIRECTLY FROM NEON POSTGRESQL DATABASE
      // =========================================================================
      const refMatch = message.match(/\b(OWS|REF|CHI)-[A-Z0-9-]+\b/i) || message.match(/\b\d{5,8}\b/);
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

      if (refMatch || isEmail) {
        const queryTerm = refMatch ? refMatch[0].toUpperCase() : text;
        try {
          const lead = await lookupApplicationFromNeon(queryTerm);

          if (lead) {
            const govStatus = lead.tracking?.governmentForm?.status || "In Review";
            const vfsStatus = lead.tracking?.vfs?.status || "Pending Handover";
            const courierStatus = lead.tracking?.courier?.status || "Pending Dispatch";

            return new Response(
              JSON.stringify({
                reply: `**Application Status: #${lead.reference}**\n\n• **Applicant:** ${lead.name}\n• **Service:** ${lead.service}\n• **Status:** ${lead.status} (${lead.progressPercent}% Completed)\n• **Embassy Pre-Audit:** ${govStatus}\n• **Consular/VFS Review:** ${vfsStatus}\n• **Courier Tracking:** ${courierStatus}\n• **Last Updated:** ${lead.date}\n\nNeed priority dispatch assistance? Chat directly with your concierge specialist on WhatsApp at **+1 (773) 974-5045**.`,
              }),
              { status: 200, headers: { "Content-Type": "application/json" } }
            );
          } else {
            return new Response(
              JSON.stringify({
                reply: `**Application Lookup: #${queryTerm}**\n\nNo active filing was found matching this reference in our live database. Please verify your reference number (found in your confirmation email) or message our Chicago desk on WhatsApp at **+1 (773) 974-5045** for an immediate lookup.`,
              }),
              { status: 200, headers: { "Content-Type": "application/json" } }
            );
          }
        } catch (dbErr) {
          console.warn("[Chat DB Lookup Notice]:", dbErr);
        }
      }

      // =========================================================================
      // 2. VERTICAL-SCOPED RESPONSES (STRICTLY CONSTRAINED TO ACTIVE PAGE)
      // =========================================================================

      // -------------------------------------------------------------------------
      // VERTICAL A: PASSPORT & CONSULAR SERVICES (passport page / subdomain)
      // -------------------------------------------------------------------------
      if (vertical === "passport") {
        // Guard against cross-vertical inquiries on passport page
        if (text.includes("website") || text.includes("software") || text.includes("seo") || text.includes("saas") || text.includes("app dev")) {
          return new Response(
            JSON.stringify({
              reply: `This desk is dedicated exclusively to **Expedited U.S. Passport & Consular Services**.\n\nFor our custom software engineering & AI division, please visit **software.oneworldsolutionsusa.com** or call **+1 (773) 974-5045**.`,
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }

        // Greetings
        if (text === "hi" || text === "hello" || text === "hey" || text.startsWith("good")) {
          return new Response(
            JSON.stringify({
              reply: `Hello! I am your **One World Passport & Consular Concierge**.\n\nHow can I assist your travel documentation today?\n• **24-Hour Emergency Rush Filing**\n• **Expedited Passport Renewal** (Adult & Minor)\n• **OCI Applications & Surrender Certificates**\n• **Application Tracking** (Enter your OWS reference #)`,
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }

        // 24H Emergency Rush
        if (text.includes("24") || text.includes("rush") || text.includes("emergency") || text.includes("urgent") || text.includes("same day")) {
          return new Response(
            JSON.stringify({
              reply: `**24-Hour Emergency Rush Passport Service:**\n\n• **Turnaround:** Form pre-audit and submission within 24 hours of document receipt.\n• **Urgent Departures:** Engineered for travel within 14 days or emergency life/business events.\n• **Required Documents:** Expiring passport, confirmed flight itinerary, two 2x2 color photos, and state ID.\n• **Guaranteed Pre-Audit:** 27-point pre-check guarantees zero consulate rejections.\n\nClick **Start Passport Intake** at the top or contact our emergency desk on WhatsApp: **+1 (773) 974-5045**.`,
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }

        // Passport Renewal
        if (text.includes("renew") || text.includes("adult") || text.includes("minor") || text.includes("expire")) {
          return new Response(
            JSON.stringify({
              reply: `**Expedited Passport Renewal Checklist:**\n\n• **Adults (10-Year):** Undamaged current passport, renewal form DS-82, proof of US status/address, and two 2x2 passport photos.\n• **Minors (< 16 Years):** Form DS-11, both parents' ID, child's original birth certificate, and parent appearance/notarized consent (DS-3053).\n• **Processing Speeds:** 24-Hour Rush, 3-Day Expedited, or 7-Day Express.\n\nReady to file? Click **Start Passport Intake** above to submit your documents securely.`,
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }

        // OCI & Surrender / Renunciation
        if (text.includes("oci") || text.includes("surrender") || text.includes("renunciation") || text.includes("india") || text.includes("consular")) {
          return new Response(
            JSON.stringify({
              reply: `**OCI & Surrender Certificate Concierge:**\n\n• **OCI Registration:** Requires Naturalization Certificate, current US passport, Surrender Certificate, and proof of Indian origin.\n• **Surrender Certificate:** Mandatory legal requirement upon acquiring US citizenship. Requires canceled Indian passport booklet.\n• **Consular Queue Handling:** We coordinate complete VFS appointment booking, document audits, and shipping courier tracking.\n\nClick **Book a Consultation** to have a specialist audit your paperwork.`,
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }

        // Lost or Stolen
        if (text.includes("lost") || text.includes("stolen") || text.includes("damaged")) {
          return new Response(
            JSON.stringify({
              reply: `**Lost / Stolen Passport Protocol:**\n\n• **Requirements:** Form DS-64 (Statement of Lost/Stolen Passport), Form DS-11, police report copy (recommended), and secondary proof of citizenship.\n• **Priority Concierge:** Flagged immediately for rush processing to replace travel documents safely.\n\nMessage our Chicago desk on WhatsApp at **+1 (773) 974-5045** for emergency guidance.`,
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }

        // Default concise passport response
        return new Response(
          JSON.stringify({
            reply: `**One World Passport & Consular Services:**\n\n• **Chicago Operations Desk:** +1 (773) 974-5045 (Mon–Fri 8:30 AM – 5:00 PM CST)\n• **Services:** 24-Hour Emergency Rush, Passport Renewal, OCI, and Surrender Certificates.\n• **Track Status:** Enter your Reference # (e.g. OWS-88231) anytime.\n\nHow can our specialists assist your travel documentation today?`,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }

      // -------------------------------------------------------------------------
      // VERTICAL B: SOFTWARE & AI ARCHITECTURE (software page / subdomain)
      // -------------------------------------------------------------------------
      if (vertical === "software") {
        if (text.includes("passport") || text.includes("visa") || text.includes("oci")) {
          return new Response(
            JSON.stringify({
              reply: `This desk is dedicated to **Enterprise Software & AI Architecture**.\n\nFor expedited passport and visa services, please visit **www.oneworldsolutionsusa.com** or call **+1 (773) 974-5045**.`,
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }

        // Greetings
        if (text === "hi" || text === "hello" || text === "hey" || text.startsWith("good")) {
          return new Response(
            JSON.stringify({
              reply: `Hello! I am your **One World Software & AI Architecture Specialist**.\n\nWhat are you looking to engineer?\n• **Custom Web Apps & Enterprise SaaS Platforms**\n• **Autonomous Agentic AI & RAG Vector Search**\n• **WhatsApp Workflow Automation Tool**\n• **100% Full IP & Source Code Ownership**`,
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }

        // AI Agents & Automation
        if (text.includes("ai") || text.includes("agent") || text.includes("rag") || text.includes("whatsapp") || text.includes("bot")) {
          return new Response(
            JSON.stringify({
              reply: `**Enterprise AI & Automation Capabilities:**\n\n• **Agentic AI:** Autonomous multi-agent pipelines for customer qualification, data extraction, and CRM syncing.\n• **RAG Vector Search:** Semantic indexing of proprietary documentation using modern vector databases.\n• **WhatsApp Automation:** 24/7 intelligent chat routing, auto-qualifying leads, and live CRM pipeline sync.\n\nSubmit your technical scope on our intake form for an immediate architecture review.`,
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }

        // Web Apps & SaaS
        return new Response(
          JSON.stringify({
            reply: `**Custom Software & SaaS Development:**\n\n• **Tech Stack:** React 19, TypeScript, TailwindCSS v4, TanStack Start, Node.js, Serverless PostgreSQL (Neon).\n• **Deliverables:** Production deployment, 100% GitHub repository transfer, complete IP ownership & NDA protection.\n• **Engagement:** One-time project, monthly dedicated squad, or CTO advisory.\n\nSubmit an intake above or message our technical director on WhatsApp: **+1 (773) 974-5045**.`,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }

      // -------------------------------------------------------------------------
      // VERTICAL C: DIGITAL MARKETING & GROWTH (marketing page / subdomain)
      // -------------------------------------------------------------------------
      if (text.includes("passport") || text.includes("visa")) {
        return new Response(
          JSON.stringify({
            reply: `This desk is dedicated to **Digital Marketing & Growth**.\n\nFor passport services, visit **www.oneworldsolutionsusa.com**.`,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({
          reply: `**One World Digital Growth Division:**\n\n• **Technical SEO:** Dominate high-intent commercial keywords with Core Web Vitals optimization.\n• **PPC Management:** Google & Meta ad sprints engineered with negative keyword filters for maximal ROAS.\n• **Conversion Optimization:** Data-driven intake funnels and A/B tested landing pages.\n\nRequest a complimentary growth audit using our intake form above.`,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    } catch (err: any) {
      console.error("[Chat API Error]:", err);
      return new Response(
        JSON.stringify({
          reply:
            "I encountered a momentary connection hiccup. Please retry or chat with our concierge team on WhatsApp at **+1 (773) 974-5045**.",
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  },
});
