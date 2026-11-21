import { createAPIFileRoute } from "@tanstack/react-start/server";
import { queryNeon } from "@/lib/neon-db";

/**
 * Neon DB Keep-Alive & Health Check Endpoint
 * Pings the Neon Serverless Postgres instance to verify connectivity and compute readiness.
 */
export const APIRoute = createAPIFileRoute("/api/keep-alive")({
  GET: async () => {
    try {
      const startTime = Date.now();

      // Ping Neon database with a lightweight query
      const result = await queryNeon<any>("SELECT 1 AS active, NOW() AS server_time");
      const durationMs = Date.now() - startTime;

      console.info(`[Keep-Alive Health] Neon active ping successful! (${durationMs}ms)`);

      return new Response(
        JSON.stringify({
          success: true,
          status: "active",
          database: "Neon Serverless Postgres",
          durationMs,
          serverTime: result[0]?.server_time,
          timestamp: new Date().toISOString(),
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    } catch (err: any) {
      console.error("[Keep-Alive Health] Neon Ping Error:", err);
      return new Response(
        JSON.stringify({
          success: false,
          status: "error",
          message: `Neon ping failed: ${err.message}`,
          timestamp: new Date().toISOString(),
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  },
  POST: async () => {
    return (APIRoute as any).GET();
  },
});
