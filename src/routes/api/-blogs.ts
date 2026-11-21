import { createAPIFileRoute } from "@tanstack/react-start/server";
import { queryNeon } from "@/lib/neon-db";

export const APIRoute = createAPIFileRoute("/api/blogs")({
  GET: async () => {
    try {
      const rows = await queryNeon(
        "SELECT * FROM public.blogs WHERE status = 'Published' ORDER BY created_at DESC"
      );
      return new Response(JSON.stringify({ ok: true, data: rows }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err: any) {
      console.error("[Neon API Error] /api/blogs:", err);
      return new Response(JSON.stringify({ ok: false, error: err.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});

