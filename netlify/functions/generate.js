/**
 * The endpoint every tool on the site calls.
 *
 * It was pinned to `llama-3.1-8b-instant`, which Groq shut down on
 * 16 August 2026 for free and developer tier keys. From that date every tool
 * returned HTTP 404 — "The model does not exist or you do not have access to
 * it" — so clicking Generate did nothing useful anywhere on the site, for
 * about four months, with a working API key.
 *
 * The lesson is the pin, not the model: a single hard-coded id turns a
 * provider's deprecation into total outage. MODELS is now a preference order,
 * and a model that has been retired falls through to the next one instead of
 * taking the site down. Keep the newest first.
 *
 * Groq's deprecation notices name gpt-oss-20b as the replacement for
 * llama-3.1-8b-instant, and gpt-oss-120b for llama-3.3-70b-versatile.
 */
const MODELS = ["openai/gpt-oss-20b", "openai/gpt-oss-120b"];

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

const SYSTEM_PROMPT =
  "You are a helpful, professional AI assistant. Provide clear, well-structured, practical responses.";

/** True for the errors that mean "try the next model", not "give up". */
function isModelUnavailable(status, message) {
  if (status === 404) return true;
  if (status === 400 && /model/i.test(message || "")) return true;
  return false;
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  let prompt;
  try {
    ({ prompt } = JSON.parse(event.body));
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: "Invalid JSON" }) };
  }

  if (!prompt) {
    return { statusCode: 400, body: JSON.stringify({ error: "No prompt" }) };
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "The AI service is not configured. Please try again later." }),
    };
  }

  let lastError = "AI service unavailable";
  let lastStatus = 502;

  for (const model of MODELS) {
    try {
      const res = await fetch(GROQ_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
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
        const text = data?.choices?.[0]?.message?.content ?? "";
        if (!text.trim()) {
          lastError = "The AI returned an empty response. Please try again.";
          lastStatus = 502;
          continue;
        }
        return {
          statusCode: 200,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ result: text.trim(), model }),
        };
      }

      const message = data?.error?.message || data?.error || `AI service error (${res.status})`;

      // A retired or unknown model is worth retrying on the next one. Anything
      // else — a bad key, a rate limit, a content filter — will fail the same
      // way on every model, so stop and report it.
      if (!isModelUnavailable(res.status, message)) {
        return {
          statusCode: res.status,
          body: JSON.stringify({ error: String(message) }),
        };
      }

      lastError = String(message);
      lastStatus = res.status;
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Network error reaching the AI service";
      lastStatus = 502;
    }
  }

  // Every model in the list failed as unavailable — the list needs updating.
  return {
    statusCode: lastStatus,
    body: JSON.stringify({ error: lastError }),
  };
};
