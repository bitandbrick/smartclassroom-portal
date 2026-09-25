import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const LEADS_TOKEN = Deno.env.get("LEADS_TOKEN") ?? "";

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function hashIP(ip: string): Promise<string> {
  const data = new TextEncoder().encode(ip);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function checkRateLimit(ipHash: string): Promise<{ allowed: boolean; count: number }> {
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const url = `${SUPABASE_URL}/rest/v1/leads?select=id&ip_hash=eq.${ipHash}&created_at=gte.${oneHourAgo}`;
  const resp = await fetch(url, {
    headers: {
      apikey: SERVICE_ROLE_KEY,
      Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
    },
  });
  if (!resp.ok) return { allowed: true, count: 0 };
  const data = await resp.json();
  const count = Array.isArray(data) ? data.length : 0;
  return { allowed: count < 5, count };
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  const url = new URL(req.url);
  const path = url.pathname;

  try {
    // ── GET /api/health ──
    if (path === "/api/health" && req.method === "GET") {
      return jsonResponse({ ok: true });
    }

    // ── POST /api/leads ──
    if (path === "/api/leads" && req.method === "POST") {
      let body: Record<string, unknown>;
      try {
        body = await req.json();
      } catch {
        return jsonResponse({ error: "Invalid JSON body" }, 400);
      }

      const name = (body.name as string)?.trim();
      const email = (body.email as string)?.trim();
      const school = (body.school as string)?.trim();
      const role = (body.role as string)?.trim() || null;
      const size = (body.size as string)?.trim() || null;
      const current_stack = (body.current_stack as string)?.trim() || null;
      const message = (body.message as string)?.trim() || null;

      if (!name || !email || !school) {
        return jsonResponse(
          { error: "Name, email, and school are required." },
          422,
        );
      }

      if (!isValidEmail(email)) {
        return jsonResponse(
          { error: "Enter a work email so we can reply." },
          422,
        );
      }

      // Rate limiting
      const clientIP = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
      const ipHash = await hashIP(clientIP);
      const { allowed, count } = await checkRateLimit(ipHash);
      if (!allowed) {
        return jsonResponse(
          { error: `Too many requests. You've submitted ${count} demo requests in the last hour. Please try again later or email us directly.` },
          429,
        );
      }

      // Insert into leads table
      const insertUrl = `${SUPABASE_URL}/rest/v1/leads`;
      const insertResp = await fetch(insertUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name,
          email,
          school,
          role,
          size,
          current_stack,
          message,
          ip_hash: ipHash,
        }),
      });

      if (!insertResp.ok) {
        return jsonResponse({ error: "Could not save your request. Please try again." }, 500);
      }

      return jsonResponse({ ok: true });
    }

    // ── GET /api/leads ──
    if (path === "/api/leads" && req.method === "GET") {
      const auth = req.headers.get("Authorization") ?? "";
      const token = auth.replace(/^Bearer\s+/i, "");

      if (!LEADS_TOKEN || token !== LEADS_TOKEN) {
        return jsonResponse({ error: "Unauthorized" }, 401);
      }

      const leadsUrl = `${SUPABASE_URL}/rest/v1/leads?select=*&order=created_at.desc&limit=200`;
      const leadsResp = await fetch(leadsUrl, {
        headers: {
          apikey: SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SERVICE_ROLE_KEY}`,
        },
      });

      if (!leadsResp.ok) {
        return jsonResponse({ error: "Could not fetch leads." }, 500);
      }

      const leads = await leadsResp.json();
      return jsonResponse(leads);
    }

    return jsonResponse({ error: "Not found" }, 404);
  } catch (err) {
    return jsonResponse({ error: err.message || "Internal server error" }, 500);
  }
});
