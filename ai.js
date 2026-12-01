// Galti Diary · Vercel Function that forwards AI requests to the Google Gemini API.
// The API key stays on the server (Vercel environment variable GEMINI_API_KEY); the browser never sees it.

const MODEL = process.env.GEMINI_MODEL || "gemini-3.7-flash";
const FALLBACK_MODELS = ["gemini-3.7-flash", "gemini-3.6-flash", "gemini-3.5-flash"];
const DAILY_LIMIT = Number(process.env.DAILY_LIMIT || 300);      // AI calls per visitor (IP) per day
const MAX_PROMPT_CHARS = 20000;
const MAX_IMAGES = 4;
const MAX_IMAGE_B64 = 5_000_000;                                  // ~3.7 MB per image after base64
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);

// Best-effort limiter: counts live in memory, so they reset when Vercel starts a new instance.
// For a hard limit across instances, connect a store such as Upstash Redis (see README).
const hits = new Map();
function overLimit(ip){
  const day = new Date().toISOString().slice(0, 10), k = ip + "|" + day;
  const n = (hits.get(k) || 0) + 1; hits.set(k, n);
  if (hits.size > 5000) for (const key of hits.keys()) if (!key.endsWith(day)) hits.delete(key);
  return n > DAILY_LIMIT;
}
const json = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

export default {
  async fetch(request) {
    const key = process.env.GEMINI_API_KEY;
    if (request.method === "GET") return json({ ok: !!key, provider: "gemini", model: MODEL });
    if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
    if (!key) return json({ error: "not_configured" }, 503);

    const allowed = process.env.ALLOWED_ORIGIN;                    // optional, e.g. https://galti-diary.vercel.app
    const origin = request.headers.get("origin");
    if (allowed && origin && origin !== allowed) return json({ error: "forbidden_origin" }, 403);

    const ip = (request.headers.get("x-forwarded-for") || "anon").split(",")[0].trim();
    if (overLimit(ip)) return json({ error: "rate_limited", detail: "Daily AI limit reached. Try again tomorrow." }, 429);

    let body;
    try { body = await request.json(); } catch { return json({ error: "bad_json" }, 400); }
    const prompt = String(body.prompt || "").slice(0, MAX_PROMPT_CHARS);
    if (!prompt) return json({ error: "empty_prompt" }, 400);
    const images = Array.isArray(body.images) ? body.images.slice(0, MAX_IMAGES) : [];
    for (const im of images) {
      if (!im || !ALLOWED_MIME.has(im.mime) || typeof im.data !== "string" || im.data.length > MAX_IMAGE_B64) return json({ error: "bad_image" }, 400);
    }

    const parts = [{ text: prompt }, ...images.map(im => ({ inline_data: { mime_type: im.mime, data: im.data } }))];
    const payload = JSON.stringify({ contents: [{ role: "user", parts }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } });
    const models = [MODEL, ...FALLBACK_MODELS.filter(m => m !== MODEL)];

    for (const model of models) {
      let r;
      try {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
          method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key }, body: payload
        });
      } catch (e) { return json({ error: "upstream_unreachable" }, 502); }
      if (r.status === 404) continue;                               // model name not available: try the next one
      if (r.status === 429) return json({ error: "rate_limited", detail: "Gemini quota reached." }, 429);
      if (!r.ok) { const t = await r.text(); return json({ error: "upstream_error", status: r.status, detail: t.slice(0, 300) }, 502); }
      const d = await r.json();
      const cand = d.candidates && d.candidates[0];
      const text = ((cand && cand.content && cand.content.parts) || []).map(p => p.text || "").join("");
      if (!text) return json({ error: "empty_response", reason: (cand && cand.finishReason) || (d.promptFeedback && d.promptFeedback.blockReason) || "unknown" }, 502);
      return json({ text, model });
    }
    return json({ error: "model_not_found", detail: "Set GEMINI_MODEL to a model listed in the Gemini API docs." }, 502);
  }
};
