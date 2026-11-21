import { createAPIFileRoute } from "@tanstack/react-start/server";
import { saveIntakeToNeon, insertLeadInNeon } from "@/lib/neon-db";

export const APIRoute = createAPIFileRoute("/api/intakes")({
  POST: async ({ request }: { request: Request }) => {
    try {
      const payload = await request.json();
      console.log("[Neon API] Processing intake submission for", payload.applicantName || payload.name);

      const intake = await saveIntakeToNeon(payload);

      // Also create corresponding tracking lead in Neon
      if (payload.trackingId) {
        await insertLeadInNeon({
          id: intake.id || `lead-${Date.now()}`,
          reference: payload.trackingId,
          date: new Date().toISOString().split("T")[0]!,
          name: payload.applicantName || payload.fullName || "Client",
          email: payload.email || payload.applicantEmail || "",
          phone: payload.phone || payload.phoneUsa || "",
          category: payload.category || payload.serviceCategory || "Passport & Consular Services",
          vertical: payload.vertical || "passport",
          service: payload.serviceTitle || payload.service || "Service Intake",
          source: "Form",
          status: "New",
          priority: payload.urgency?.toLowerCase().includes("rush") ? "High" : "Normal",
          isSpecialRequest: false,
          engagementModel: payload.speedTierId || "",
          progressPercent: 25,
          notes: payload.notes || payload.details || "",
          documents: payload.documents || payload.fileUrls || [],
          milestones: [],
          tracking: {
            governmentForm: { status: "Not Started", ref: "" },
            vfs: { status: "Not Started", ref: "" },
            courier: { status: "Not Started", ref: "" },
          },
        });
      }

      return new Response(JSON.stringify({ ok: true, intake }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err: any) {
      console.error("[Neon API Error] /api/intakes:", err);
      return new Response(JSON.stringify({ ok: false, error: err.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});
