import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cv.pdf")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { getCvPdfData } = await import("@/lib/portfolio.server");
        const cv = await getCvPdfData();

        if (!cv) {
          return new Response("CV not found", {
            status: 404,
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        }

        const etag = `"${cv.meta.sha256}"`;
        if (request.headers.get("if-none-match") === etag) {
          return new Response(null, {
            status: 304,
            headers: {
              ETag: etag,
              "Cache-Control":
                "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
            },
          });
        }

        const safeFileName =
          cv.meta.fileName.replace(/["\\\r\n]/g, "") || "CV.pdf";

        return new Response(Buffer.from(cv.buffer), {
          status: 200,
          headers: {
            "Content-Type": cv.meta.contentType || "application/pdf",
            "Content-Disposition": `inline; filename="${safeFileName}"`,
            "Content-Length": String(cv.buffer.byteLength),
            ETag: etag,
            "Cache-Control":
              process.env.NODE_ENV === "development"
                ? "no-store"
                : "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
          },
        });
      },
    },
  },
});
