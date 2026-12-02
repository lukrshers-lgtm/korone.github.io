const LICENSE_SHA256 = "6da0062a0e9dab12ca5f685ecd2a6b9523de90e9009adc12df41f69cadf77f71";
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "POST, OPTIONS",
  "access-control-allow-headers": "content-type",
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/license/validate") {
      return Response.json({ error: "Not found" }, { status: 404 });
    }
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS });
    }
    if (request.method !== "POST") {
      return Response.json({ error: "Use POST" }, { status: 405, headers: CORS });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: "Expected JSON body" }, { status: 400, headers: CORS });
    }
    if (typeof body?.key !== "string" || body.key.length > 200) {
      return Response.json({ error: "Provide a license key in 'key'" }, { status: 400, headers: CORS });
    }

    const bytes = new TextEncoder().encode(body.key.trim());
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const hash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    const valid = hash === LICENSE_SHA256;
    return Response.json(
      valid ? { valid: true, status: "active" } : { valid: false, status: "invalid" },
      { status: 200, headers: CORS },
    );
  },
};
