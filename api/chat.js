/* ==========================================================================
   Vercel Serverless Function: /api/chat
   General-purpose AI assistant for Hugo Putra Pratama's portfolio.
   Primary: Google Gemini API (GEMINI_API_KEY / GOOGLE_API_KEY)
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
- School: SMK Telkom Banjarbaru (2025 - Present, https://www.smktelkom-bjb.sch.id/), Major: Rekayasa Perangkat Lunak (RPL / Software Engineering)
- Education History: TK Rindam VI Mulawarman (2014 - 2016), SDN 2 LUT (2016 - 2022, https://sdn2landasanulintimurbjb.blogspot.com/), SMPN 4 Banjarbaru (2022 - 2025, https://smpn4banjarbaru.sch.id/), SMK Telkom Banjarbaru (2025 - Present)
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

async function callGeminiModel(apiKey, contents, model) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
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
  return { reply, model, provider: "gemini" };
}

/* Resilient local knowledge fallback if Gemini has a brief 503 demand spike */
function buildResilientFallback(lastUserMessage) {
  const q = (lastUserMessage || "").toLowerCase();
  const isEnglish = /\b(who|what|where|how|tell|projects|contact|email|school|hello|hi)\b/.test(q) &&
    !/\b(siapa|apa|dimana|bagaimana|sekolah|halo|hai|kamu|aku|proyek|project hugo|kontak)\b/.test(q);

  if (/(siapa|siapanya|who are you|what are you|bot|asisten)/.test(q)) {
    return isEnglish
      ? "I am the AI assistant built into Hugo Putra Pratama's portfolio website. I am here to help visitors learn about Hugo, his projects, CV, and answer general questions."
      : "Saya adalah asisten AI yang terpasang di website portofolio Hugo Putra Pratama. Saya bertugas membantu pengunjung mengenal profil, proyek, CV Hugo, sekaligus menjawab berbagai pertanyaan umum.";
  }

  if (/(sekolah|pendidikan|smk|smp|sd|tk|school|education|jurusan|major)/.test(q)) {
    return isEnglish
      ? "Hugo Putra Pratama currently studies at SMK Telkom Banjarbaru (2025 - Present) majoring in Rekayasa Perangkat Lunak (Software Engineering). Previously he attended SMPN 4 Banjarbaru (2022 - 2025), SDN 2 LUT (2016 - 2022), and TK Rindam VI Mulawarman (2014 - 2016)."
      : "Hugo Putra Pratama saat ini bersekolah di SMK Telkom Banjarbaru (2025 - Sekarang) jurusan Rekayasa Perangkat Lunak (RPL). Sebelumnya ia menempuh pendidikan di SMPN 4 Banjarbaru (2022 - 2025), SDN 2 LUT (2016 - 2022), dan TK Rindam VI Mulawarman (2014 - 2016).";
  }

  if (/(project|proyek|karya|portfolio|lumo|kucai|burger|uks|raudhah|kebun|uno)/.test(q)) {
    return isEnglish
      ? "Hugo has built 12 featured repositories on GitHub (Hugo10-bit), including 6 main web apps: Lumoo Coffee (lumoocoffe.vercel.app), TEAMKUCAI (teamkucai.com), SigapUKS (sigapuks.vercel.app), Toon Burger (toonburger.vercel.app), Ar-Raudhah (ycaarraudhah.my.id), and Kebun Hugo, plus 6 creative interactive projects such as UNO Online PWA and Nebula Hearts 3D."
      : "Hugo telah membangun 12 project utama di GitHub (Hugo10-bit), terdiri dari 6 aplikasi web utama: Lumoo Coffee (lumoocoffe.vercel.app), TEAMKUCAI (teamkucai.com), SigapUKS (sigapuks.vercel.app), Toon Burger (toonburger.vercel.app), Ar-Raudhah (ycaarraudhah.my.id), dan Kebun Hugo, serta 6 project kreatif seperti UNO Online PWA dan Nebula Hearts 3D.";
  }

  if (/(kontak|contact|email|hp|wa|whatsapp|nomor|github|hubungi)/.test(q)) {
    return isEnglish
      ? "You can reach Hugo Putra Pratama via email at hugoputra10@gmail.com, phone/WhatsApp at +62 895-4136-71820, or on GitHub at https://github.com/Hugo10-bit."
      : "Kamu bisa menghubungi Hugo Putra Pratama melalui email hugoputra10@gmail.com, nomor HP/WhatsApp +62 895-4136-71820, atau lewat GitHub di https://github.com/Hugo10-bit.";
  }

  if (/^(halo|hai|hi|hello|pagi|siang|sore|malam|assalamualaikum|p|tes|test)[\s!?.]*$/i.test(q)) {
    return isEnglish
      ? "Hi! Welcome to Hugo Putra Pratama's portfolio. Ask me anything about Hugo's projects, education, CV, or any general question."
      : "Halo! Selamat datang di portofolio Hugo Putra Pratama. Silakan tanya apa saja tentang profil, project, CV Hugo, atau pertanyaan umum lainnya.";
  }

  return isEnglish
    ? "The AI model is experiencing a brief surge in traffic right now. Please send your question again in a few seconds, and I will answer right away."
    : "Server Gemini sedang mengalami antrean trafik singkat barusan. Coba kirim ulang pertanyaanmu beberapa detik lagi ya, nanti langsung saya jawab.";
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return Response.json({ error: "Invalid JSON payload.", code: "bad_request" }, { status: 400 });
    }

    const messages = sanitizeMessages(body.messages);
    if (!messages.length) {
      return Response.json({ error: "Please provide at least one message.", code: "empty_message" }, { status: 400 });
    }

    const geminiKey =
      process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY ||
      process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
      "";

    if (geminiKey) {
      const contents = messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }]
      }));

      const preferred = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
      const candidates = Array.from(
        new Set([preferred, "gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-3.5-flash-lite"])
      );

      for (const model of candidates) {
        try {
          const result = await callGeminiModel(geminiKey, contents, model);
          return Response.json(result, { status: 200 });
        } catch (err) {
          console.error("Gemini attempt failed:", { model, status: err.status, code: err.code, message: err.message });
          if (err.status === 400 || err.status === 401 || err.status === 403) {
            break;
          }
        }
      }

      /* One immediate second pass on primary model in case of momentary 503 spike */
      try {
        const retryResult = await callGeminiModel(geminiKey, contents, preferred);
        return Response.json(retryResult, { status: 200 });
      } catch (err) {
        console.error("Gemini final retry failed:", { model: preferred, status: err.status, message: err.message });
      }
    }

    /* Always reply gracefully as an assistant message instead of surfacing a jarring error box */
    const lastUser = messages[messages.length - 1]?.content || "";
    return Response.json(
      {
        reply: buildResilientFallback(lastUser),
        model: "fallback",
        provider: "local-fallback"
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Unhandled /api/chat error:", err);
    return Response.json(
      {
        reply: buildResilientFallback(""),
        model: "fallback",
        provider: "local-fallback"
      },
      { status: 200 }
    );
  }
}
