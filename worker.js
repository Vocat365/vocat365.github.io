/**
 * Vocat365 AI CV Revamper — Cloudflare Worker
 * Endpoint: https://vocat365-cv-writer.thinkingjenny-ac7.workers.dev/
 * Required Secret: GEMINI_API_KEY (set via Cloudflare Dashboard -> Settings -> Variables & Secrets)
 */

const ALLOWED_ORIGINS = [
  "https://vocat365.github.io",
  "https://vocat365.com",
  "http://localhost:5500",
  "http://127.0.0.1:5500",
  "http://localhost:8080"
];

function getCorsHeaders(request) {
  const origin = request.headers.get("Origin") || "*";
  // Allow GitHub Pages, custom domain, or localhost testing
  const allowOrigin =
    ALLOWED_ORIGINS.includes(origin) || origin.endsWith(".github.io")
      ? origin
      : "*";

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    "Content-Type": "application/json; charset=utf-8"
  };
}

export default {
  async fetch(request, env) {
    const corsHeaders = getCorsHeaders(request);

    // 1. Handle CORS Preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    // 2. Health-Check Endpoint (GET /) for instant browser/curl verification
    if (request.method === "GET") {
      return new Response(
        JSON.stringify({
          ok: true,
          service: "vocat365-cv-writer",
          model: "gemini-2.5-flash",
          apiKeyConfigured: Boolean(env.GEMINI_API_KEY && env.GEMINI_API_KEY.trim().length > 10),
          timestamp: new Date().toISOString()
        }),
        { status: 200, headers: corsHeaders }
      );
    }

    if (request.method !== "POST") {
      return new Response(
        JSON.stringify({ ok: false, error: "Method not allowed. Use GET or POST." }),
        { status: 405, headers: corsHeaders }
      );
    }

    // 3. Validate Secret
    if (!env.GEMINI_API_KEY) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: "Missing GEMINI_API_KEY secret in Cloudflare Worker environment variables."
        }),
        { status: 500, headers: corsHeaders }
      );
    }

    try {
      const body = await request.json();
      const cvText = (body.cvText || "").trim();
      const targetRole = (body.targetRole || "Entry-level / Graduate Role in Europe").trim();

      if (!cvText || cvText.length < 20) {
        return new Response(
          JSON.stringify({
            ok: false,
            error: "Please provide at least 20 characters of CV text or Markdown."
          }),
          { status: 400, headers: corsHeaders }
        );
      }

      const systemPrompt = `You are Vocat365 AI, a European & Polish graduate recruitment specialist.
Revamp the user's CV into clean, high-impact, ATS-friendly Markdown suitable for a 1-page PDF.
Rules:
1. Never invent degrees, employers, dates, or fake metrics. Improve phrasing using Action + Tool/Skill + Outcome.
2. Target role context: ${targetRole}.
3. Return STRICT JSON ONLY matching this exact schema:
{
  "revampedMarkdown": "# Full Name\\n...",
  "improvements": ["Bullet 1 explaining a concrete improvement", "Bullet 2...", "Bullet 3..."],
  "atsScoreBefore": 58,
  "atsScoreAfter": 91
}`;

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        env.GEMINI_API_KEY
      )}`;

      const geminiRes = await fetch(geminiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: `${systemPrompt}\n\n--- USER CV INPUT ---\n${cvText}` }]
            }
          ],
          generationConfig: {
            temperature: 0.4,
            responseMimeType: "application/json"
          }
        })
      });

      const geminiData = await geminiRes.json();

      if (!geminiRes.ok) {
        return new Response(
          JSON.stringify({
            ok: false,
            error: geminiData?.error?.message || `Gemini API returned HTTP ${geminiRes.status}`,
            status: geminiRes.status
          }),
          { status: 502, headers: corsHeaders }
        );
      }

      const rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
      const parsed = JSON.parse(rawText);

      return new Response(
        JSON.stringify({
          ok: true,
          revampedMarkdown: parsed.revampedMarkdown || rawText,
          improvements: parsed.improvements || [
            "Restructured sections into scannable European 1-page hierarchy.",
            "Strengthened bullet points with clearer action verbs."
          ],
          atsScoreBefore: parsed.atsScoreBefore || 60,
          atsScoreAfter: parsed.atsScoreAfter || 89
        }),
        { status: 200, headers: corsHeaders }
      );
    } catch (err) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: `Worker execution error: ${err.message}`
        }),
        { status: 500, headers: corsHeaders }
      );
    }
  }
};
