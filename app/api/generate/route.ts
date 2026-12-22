import { NextRequest, NextResponse } from "next/server";

export const maxDuration = 30;

/**
 * Local-development twin of netlify/functions/generate.js.
 *
 * In production the browser calls /.netlify/functions/generate; this route
 * exists so the same request works under `next dev`, where Netlify functions
 * are not running. It previously pointed at api-inference.huggingface.co,
 * which no longer resolves at all, so it had been dead for some time without
 * anyone noticing — nothing calls it in production.
 *
 * Keep MODELS in step with the Netlify function.
 */
const MODELS = ["openai/gpt-oss-20b", "openai/gpt-oss-120b"];
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const SYSTEM_PROMPT =
  "You are a helpful, professional AI assistant. Provide clear, well-structured, practical responses.";

function isModelUnavailable(status: number, message: string) {
  if (status === 404) return true;
  if (status === 400 && /model/i.test(message)) return true;
  return false;
}

export async function POST(req: NextRequest) {
  const { prompt } = await req.json();
  if (!prompt) return NextResponse.json({ error: "No prompt" }, { status: 400 });

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GROQ_API_KEY is not set. Add it to .env.local to use the tools locally." },
      { status: 500 }
    );
  }

  let lastError = "AI service unavailable";
  let lastStatus = 502;

  for (const model of MODELS) {
    try {
      const res = await fetch(GROQ_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content: prompt },
          ],
          max_tokens: 1200,
          temperature: 0.7,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        const text: string = data?.choices?.[0]?.message?.content ?? "";
        if (text.trim()) return NextResponse.json({ result: text.trim(), model });
        lastError = "The AI returned an empty response. Please try again.";
        continue;
      }

      const message = String(data?.error?.message || data?.error || `AI service error (${res.status})`);
      if (!isModelUnavailable(res.status, message)) {
        return NextResponse.json({ error: message }, { status: res.status });
      }
      lastError = message;
      lastStatus = res.status;
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Network error reaching the AI service";
      lastStatus = 502;
    }
  }

  return NextResponse.json({ error: lastError }, { status: lastStatus });
}
