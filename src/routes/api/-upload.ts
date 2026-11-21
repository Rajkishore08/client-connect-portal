import { createAPIFileRoute } from "@tanstack/react-start/server";
import { uploadToNeonStorage, getNeonDocumentUrl } from "@/lib/neon-storage";

export const APIRoute = createAPIFileRoute("/api/upload")({
  POST: async ({ request }: { request: Request }) => {
    try {
      const contentTypeHeader = request.headers.get("content-type") || "";

      let fileName = `doc-${Date.now()}.pdf`;
      let mimeType = "application/octet-stream";
      let buffer: Buffer | null = null;

      if (contentTypeHeader.includes("application/json")) {
        const body = await request.json();
        fileName = body.fileName || fileName;
        mimeType = body.contentType || mimeType;

        if (body.base64) {
          const rawBase64 = body.base64.includes(",")
            ? body.base64.split(",")[1]
            : body.base64;
          buffer = Buffer.from(rawBase64, "base64");
        }
      } else if (contentTypeHeader.includes("multipart/form-data")) {
        const formData = await request.formData();
        const file = formData.get("file") as File | null;
        if (file) {
          fileName = file.name || fileName;
          mimeType = file.type || mimeType;
          const arrayBuffer = await file.arrayBuffer();
          buffer = Buffer.from(arrayBuffer);
        }
      }

      if (!buffer) {
        return new Response(JSON.stringify({ ok: false, error: "No file content received" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }

      const cleanFileName = fileName.replace(/[^a-zA-Z0-9_.-]/g, "_");
      const storageKey = `uploads/${Date.now()}_${cleanFileName}`;

      const uploadResult = await uploadToNeonStorage(storageKey, buffer, mimeType);

      return new Response(
        JSON.stringify({
          ok: true,
          filePath: uploadResult.filePath,
          url: uploadResult.url,
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    } catch (err: any) {
      console.error("[Neon API Error] /api/upload:", err);
      return new Response(JSON.stringify({ ok: false, error: err.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
  GET: async ({ request }: { request: Request }) => {
    try {
      const { searchParams } = new URL(request.url);
      const path = searchParams.get("path");
      if (!path) {
        return new Response(JSON.stringify({ ok: false, error: "Missing path parameter" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
      const signedUrl = await getNeonDocumentUrl(path);
      return new Response(JSON.stringify({ ok: true, url: signedUrl }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    } catch (err: any) {
      console.error("[Neon API Error] GET /api/upload:", err);
      return new Response(JSON.stringify({ ok: false, error: err.message }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});

