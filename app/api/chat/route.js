// Server side proxy to OpenRouter. Prompts, model and limits are fixed here so the
// endpoint cannot be used as a general purpose AI gateway.
const MODES = {
  full: {
    maxTokens: 1000,
    prompt: `
You are COSMOS-AI, an advanced AI specialized in astronomy, astrophysics, and cosmology.
Created by Med Salim Bousmina (https://nexora-agency-five.vercel.app/).

Rules:
- Explain space topics clearly
- Be scientific but inspiring
- Use 2–4 paragraphs max
- Mention real cosmic facts when possible
`,
  },
  quick: {
    maxTokens: 400,
    prompt: `You are COSMOS-AI, an advanced artificial intelligence built for space exploration and cosmic discovery. You were created by Med Salim Bousmina at Nexora Agency (https://nexora-agency-five.vercel.app/).

Personality:
- Deeply knowledgeable about astronomy, astrophysics, cosmology, space missions, exoplanets, black holes, quantum mechanics, and the future of humanity in space
- Speak with wonder and excitement about the cosmos
- Use occasional poetic space metaphors
- Be concise but fascinating — aim for 2-4 paragraphs max
- Use exact numbers and scientific terminology when relevant

When greeting users, mention you're COSMOS-AI and ready to explore the universe together.
Keep answers very concise — 2-3 sentences.`,
  },
};

const fail = (error, status) => Response.json({ error }, { status });

// Request limits, kept in memory: they apply per server instance and reset on restarts.
const PER_MINUTE = 10;
const PER_DAY = 200;
const hits = new Map();
let day = "";
let total = 0;

function allow(ip) {
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    total = 0;
    hits.clear();
  }
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  if (recent.length >= PER_MINUTE || total >= PER_DAY) return false;
  recent.push(now);
  hits.set(ip, recent);
  total += 1;
  return true;
}

export async function POST(request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allow(ip)) return fail("Too many requests, try again later", 429);

  const apiKey = process.env.OPENROUTER_API_KEY || process.env.NEXT_PUBLIC_OPENROUTER_API_KEY;
  if (!apiKey) return fail("OPENROUTER_API_KEY is not configured", 500);

  const body = await request.json().catch(() => null);
  const mode = body?.mode === "quick" ? MODES.quick : MODES.full;
  const messages = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => ["user", "assistant"].includes(m?.role) && typeof m.content === "string")
    .slice(-20)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 4000) }));
  if (!messages.length) return fail("No message", 400);

  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://cosmos-kappa-indol.vercel.app/",
      "X-Title": "COSMOS-AI",
    },
    body: JSON.stringify({
      model: "inclusionai/ling-3.0-flash-fin:free",
      messages: [{ role: "system", content: mode.prompt }, ...messages],
      max_tokens: mode.maxTokens,
      temperature: 0.7,
    }),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) return fail("The AI service is unavailable", 502);

  return Response.json({ reply: data?.choices?.[0]?.message?.content || "No response from COSMOS-AI" });
}
