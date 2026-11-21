import { createAPIFileRoute } from "@tanstack/react-start/server";
import {
  fetchLeadsFromNeon,
  insertLeadInNeon,
  updateLeadInNeon,
  deleteLeadFromNeon,
} from "@/lib/neon-db";

export const APIRoute = createAPIFileRoute("/api/leads")({
  GET: async () => {
    try {
      const leads = await fetchLeadsFromNeon();
      return new Response(JSON.stringify({ ok: true, data: leads }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err: any) {
      console.error("[Neon API Error] GET /api/leads:", err);
      return new Response(JSON.stringify({ ok: false, error: err.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
  POST: async ({ request }: { request: Request }) => {
    try {
      const lead = await request.json();
      await insertLeadInNeon(lead);
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err: any) {
      console.error("[Neon API Error] POST /api/leads:", err);
      return new Response(JSON.stringify({ ok: false, error: err.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
  PATCH: async ({ request }: { request: Request }) => {
    try {
      const { id, updates } = await request.json();
      if (!id) {
        return new Response(JSON.stringify({ ok: false, error: "Missing lead id" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
      await updateLeadInNeon(id, updates);
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err: any) {
      console.error("[Neon API Error] PATCH /api/leads:", err);
      return new Response(JSON.stringify({ ok: false, error: err.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
  DELETE: async ({ request }: { request: Request }) => {
    try {
      const { searchParams } = new URL(request.url);
      const id = searchParams.get("id");
      if (!id) {
        return new Response(JSON.stringify({ ok: false, error: "Missing id query param" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
      await deleteLeadFromNeon(id);
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err: any) {
      console.error("[Neon API Error] DELETE /api/leads:", err);
      return new Response(JSON.stringify({ ok: false, error: err.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});

