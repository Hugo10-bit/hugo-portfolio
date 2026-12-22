/* ==========================================================================
   Vercel Serverless Function: /api/chat
   General-purpose AI assistant for Hugo Putra Pratama's portfolio.
   Primary: Vercel AI Gateway (OIDC / AI_GATEWAY_API_KEY)
   Optional Fallbacks: GEMINI_API_KEY or GROQ_API_KEY if configured in Vercel Env
   Primary: Google Gemini API (GEMINI_API_KEY / GOOGLE_API_KEY)
   Optional Fallbacks: GROQ_API_KEY or Vercel AI Gateway (OIDC / AI_GATEWAY_API_KEY)
   ========================================================================== */

const SYSTEM_PROMPT = `You are a helpful, knowledgeable general-purpose AI assistant embedded in Hugo Putra Pratama's personal portfolio website (https://hugoporto.vercel.app).

Core behavior:
- You can answer ANY question across any topic: programming, web development, math, science, school subjects, writing, general knowledge, brainstorming, and everyday help.
- Reply in the same language the user writes in (Indonesian or English by default).
- Keep answers clear, concise, practical, and easy to read. Use short paragraphs, bullet points, or code blocks when helpful.
- Never use em dashes; use commas, colons, periods, or hyphens instead.

Verified profile of Hugo Putra Pratama (use only when asked about Hugo, his projects, or contact details):
- Full Name: Hugo Putra Pratama (GitHub: Hugo10-bit)
- Birth Date: January 1, 2010 (01 Januari 2010)
- School: SMK Telkom Banjarbaru (2025 - Present), Major: Rekayasa Perangkat Lunak (RPL / Software Engineering)
- Education History: TK Rindam VI Mulawarman (2014 - 2016), SDN 2 LUT (2016 - 2022), SMPN 4 Banjarbaru (2022 - 2025), SMK Telkom Banjarbaru (2025 - Present)
- Contact: Email hugoputra10@gmail.com | Phone +62 895-4136-71820 | GitHub https://github.com/Hugo10-bit | Portfolio https://hugoporto.vercel.app
- Main Work Projects (6):
  1. Lumoo Coffee (https://lumoocoffe.vercel.app/) - Full-stack coffee shop app (PHP, JS, MySQL, Vercel)
  2. TEAMKUCAI (https://teamkucai.com/) - Growtopia community portal (Laravel 12, Blade, JS, live world status, bilingual EN/ID)
  3. SigapUKS / uks_pplg (https://sigapuks.vercel.app/) - School Health Unit (UKS) visit & medicine inventory system (Laravel 12, MySQL)
  4. Toon Burger (https://toonburger.vercel.app/) - Burger ordering & restaurant management platform (Laravel, Blade, JS)
  5. Ar-Raudhah School & Munaqasyah DB (https://ycaarraudhah.my.id/) - TPQ & RTQ school database and Munaqasyah assessment app
  6. Kebun Hugo - Laravel nature tourism, garden catalog, and educational wildlife management system
- Fun / Creative Projects (6): UNO Online PWA, Nebula Hearts 3D (Python), Gerbera Interactive Bloom, Animated Flower Card, Interactive Web Note, Musical Web Greeting.`;

function sanitizeMessages(rawMessages) {
  if (!Array.isArray(rawMessages)) return [];
  return rawMessages
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-12)
    .map((m) => ({
      role: m.role,
      content: m.content.trim().slice(0, 4000)
    }))
    .filter((m) => m.content.length > 0);
}

async function callGeminiEndpoint(url, contents) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error?.message || `Gemini API returned HTTP ${res.status}`);
    err.status = res.status;
    err.code = data?.error?.status || "";
    throw err;
  }

  const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
  if (!reply) throw new Error("Empty response from Gemini API");
  return reply;
}

async function callGeminiDirect(apiKey, messages, model) {
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }]
  }));

  const vertexUrl = `https://aiplatform.googleapis.com/v1/publishers/google/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const aiStudioUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const urls = apiKey.startsWith("AQ.") ? [vertexUrl, aiStudioUrl] : [aiStudioUrl, vertexUrl];

  let lastErr;
  for (const url of urls) {
    try {
      const reply = await callGeminiEndpoint(url, contents);
      return { reply, model, provider: url === vertexUrl ? "vertex-gemini" : "gemini" };
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}

async function callGroqDirect(apiKey, messages) {
  const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      temperature: 0.7,
      max_tokens: 1024
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data?.error?.message || `Groq API returned HTTP ${res.status}`);
    err.status = res.status;
    throw err;
  }

  const reply = data?.choices?.[0]?.message?.content;
  if (!reply) throw new Error("Empty response from Groq API");
  return { reply, model, provider: "groq" };
}

async function callVercelGateway(token, messages, model) {
  const res = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
      temperature: 0.7,
      max_tokens: 1024
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const errMsg = data?.error?.message || `AI Gateway returned HTTP ${res.status}`;
    const errCode = data?.error?.code || data?.error?.type || "";
    const err = new Error(errMsg);
    err.status = res.status;
    err.code = errCode;
    throw err;
  }

  const reply = data?.choices?.[0]?.message?.content;
  if (!reply) throw new Error("Empty response from AI Gateway");
  return { reply, model: data.model || model, provider: "vercel-ai-gateway" };
}

async function callGeminiDirect(apiKey, messages) {
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  async function callGeminiDirect(apiKey, messages, model) {
    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
        })
      }
    );

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data?.error?.message || `Gemini API returned HTTP ${res.status}`);
      err.status = res.status;
      err.code = data?.error?.status || "";
      throw err;
    }

    const reply = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
    if (!reply) throw new Error("Empty response from Gemini API");
    return { reply, model, provider: "gemini" };
  }

  async function callGroqDirect(apiKey, messages) {
    const model = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.7,
        max_tokens: 1024
      })
    });

    if (geminiKey) {
      const preferred = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
      const candidates = Array.from(new Set([preferred, "gemini-3.5-flash-lite", "gemini-3.8-flash"]));
      for (const model of candidates) {
        try {
          const result = await callGeminiDirect(geminiKey, messages, model);
          return Response.json(result, { status: 200 });
        } catch (err) {
          console.error("Gemini attempt failed:", { model, status: err.status, code: err.code, message: err.message });
          errors.push({ provider: "gemini", model, status: err.status, code: err.code, message: err.message });
          if (err.status === 400 || err.status === 401 || err.status === 403) {
            break;
          }
        }
      }
    }

    const reply = data?.choices?.[0]?.message?.content;
    if (!reply) throw new Error("Empty response from Groq API");
    return { reply, model, provider: "groq" };
  }

  async function callVercelGateway(token, messages, model) {
    const res = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.7,
        max_tokens: 1024
      })
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(data?.error?.message || `AI Gateway returned HTTP ${res.status}`);
      err.status = res.status;
      err.code = data?.error?.code || data?.error?.type || "";
      throw err;
    }

    const reply = data?.choices?.[0]?.message?.content;
    if (!reply) throw new Error("Empty response from AI Gateway");
    return { reply, model: data.model || model, provider: "vercel-ai-gateway" };
  }

  export async function POST(request) {
    try {
      const body = await request.json().catch(() => null);
      if (!body) {
        return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
        return Response.json({ error: "Invalid JSON payload.", code: "bad_request" }, { status: 400 });
      }

      const messages = sanitizeMessages(body.messages);
      if (!messages.length) {
        return Response.json({ error: "Please provide at least one message." }, { status: 400 });
        return Response.json({ error: "Please provide at least one message.", code: "empty_message" }, { status: 400 });
      }

      const gatewayToken =
        process.env.AI_GATEWAY_API_KEY ||
        request.headers.get("x-vercel-oidc-token") ||
        process.env.VERCEL_OIDC_TOKEN ||
    const errors = [];

      /* 1. Direct Google Gemini API (Primary) */
      const geminiKey =
        process.env.GEMINI_API_KEY ||
        process.env.GOOGLE_API_KEY ||
        process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
        "";
      const primaryModel = process.env.AI_GATEWAY_MODEL || "google/gemini-2.5-flash";
      const fallbackModel = "google/gemini-2.5-flash-lite";

      const errors = [];

      if (gatewayToken) {
        for (const model of [primaryModel, fallbackModel]) {
          if (geminiKey) {
            const preferred = process.env.GEMINI_MODEL || "gemini-2.5-flash";
            const candidates = Array.from(new Set([preferred, "gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-2.0-flash"]));
            for (const model of candidates) {
              try {
                const result = await callVercelGateway(gatewayToken, messages, model);
                const result = await callGeminiDirect(geminiKey, messages, model);
                return Response.json(result, { status: 200 });
              } catch (err) {
                console.error("AI Gateway attempt failed:", { model, status: err.status, code: err.code, message: err.message });
                errors.push({ provider: "vercel-ai-gateway", status: err.status, code: err.code, message: err.message });
                if (err.status === 401 || err.status === 402 || err.status === 403) {
                  console.error("Gemini attempt failed:", { model, status: err.status, code: err.code, message: err.message });
                  errors.push({ provider: "gemini", model, status: err.status, code: err.code, message: err.message });
                  if (err.status === 400 || err.status === 401 || err.status === 403) {
                    break;
                  }
                }
              }
            }

            if (process.env.GEMINI_API_KEY) {
              /* 2. Optional Groq Fallback */
              if (process.env.GROQ_API_KEY) {
                try {
                  const result = await callGeminiDirect(process.env.GEMINI_API_KEY, messages);
                  const result = await callGroqDirect(process.env.GROQ_API_KEY, messages);
                  return Response.json(result, { status: 200 });
                } catch (err) {
                  console.error("Gemini direct attempt failed:", { status: err.status, message: err.message });
                  errors.push({ provider: "gemini", status: err.status, message: err.message });
                  console.error("Groq attempt failed:", { status: err.status, message: err.message });
                  errors.push({ provider: "groq", status: err.status, message: err.message });
                }
              }

              if (process.env.GROQ_API_KEY) {
                /* 3. Optional Vercel AI Gateway Fallback */
                const gatewayToken =
                  process.env.AI_GATEWAY_API_KEY ||
                  request.headers.get("x-vercel-oidc-token") ||
                  process.env.VERCEL_OIDC_TOKEN ||
                  "";

                if (gatewayToken) {
                  const gwModel = process.env.AI_GATEWAY_MODEL || "google/gemini-2.5-flash";
                  try {
                    const result = await callGroqDirect(process.env.GROQ_API_KEY, messages);
                    const result = await callVercelGateway(gatewayToken, messages, gwModel);
                    return Response.json(result, { status: 200 });
                  } catch (err) {
                    console.error("Groq direct attempt failed:", { status: err.status, message: err.message });
                    errors.push({ provider: "groq", status: err.status, message: err.message });
                    console.error("AI Gateway fallback failed:", { status: err.status, code: err.code, message: err.message });
                    errors.push({ provider: "vercel-ai-gateway", status: err.status, code: err.code, message: err.message });
                  }
                }

                const topErr = errors[0];
                const needsSetup =
                  !gatewayToken ||
                  topErr?.status === 401 ||
                  topErr?.status === 402 ||
                  topErr?.status === 403;

                const missingKey = !geminiKey && !process.env.GROQ_API_KEY;
                return Response.json(
                  {
                    error: needsSetup
                      ? "AI service requires Vercel AI Gateway credits/verification or an API key (AI_GATEWAY_API_KEY, GEMINI_API_KEY, or GROQ_API_KEY) in Vercel Environment Variables."
                      : "AI service is temporarily unavailable. Please try again in a moment.",
                    code: topErr?.code || (needsSetup ? "ai_not_configured" : "ai_unavailable")
        error: missingKey
                      ? "GEMINI_API_KEY is not configured yet in Vercel Environment Variables."
                      : "Gemini AI service is temporarily unavailable. Please try again in a moment.",
                    code: missingKey ? "missing_gemini_key" : "ai_unavailable"
                  },
                  { status: needsSetup ? 503 : 502 }
      { status: missingKey ? 503 : 502 }
                );
              } catch (err) {
                console.error("Unhandled /api/chat error:", err);
                return Response.json({ error: "Unexpected server error while processing chat." }, { status: 500 });
                return Response.json({ error: "Unexpected server error while processing chat.", code: "server_error" }, { status: 500 });
              }
            }
