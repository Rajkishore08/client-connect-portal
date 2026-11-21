import { createAPIFileRoute } from "@tanstack/react-start/server";
import { saveConsultationToNeon } from "@/lib/neon-db";

export const APIRoute = createAPIFileRoute("/api/bookings")({
  POST: async ({ request }: { request: Request }) => {
    try {
      const payload = await request.json();
      console.log("[Neon API] Processing consultation booking for", payload.name || payload.clientName);

      const consultation = await saveConsultationToNeon(payload);

      return new Response(JSON.stringify({ ok: true, consultation }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err: any) {
      console.error("[Neon API Error] /api/bookings:", err);
      return new Response(JSON.stringify({ ok: false, error: err.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});
