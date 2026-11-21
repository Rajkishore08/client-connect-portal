import { createAPIFileRoute } from "@tanstack/react-start/server";
import { lookupApplicationFromNeon } from "@/lib/neon-db";

export const APIRoute = createAPIFileRoute("/api/lookup")({
  GET: async ({ request }: { request: Request }) => {
    try {
      const { searchParams } = new URL(request.url);
      const q = searchParams.get("q") || "";
      if (!q.trim()) {
        return new Response(JSON.stringify({ ok: true, lead: null }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }

      const lead = await lookupApplicationFromNeon(q);
      return new Response(JSON.stringify({ ok: true, lead }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err: any) {
      console.error("[Neon API Error] /api/lookup:", err);
      return new Response(JSON.stringify({ ok: false, error: err.message, lead: null }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});

