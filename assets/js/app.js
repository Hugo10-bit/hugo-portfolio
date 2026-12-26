/* ==========================================================================
   Hugo Putra Pratama Portfolio - Interactive Runtime
   Handles theme toggle, bilingual EN/ID switching, Ctrl+K search modal,
   accessible project detail dialog, filtering/sorting, and live GitHub sync.
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const hiddenRepos = new Set(["hugo-portfolio", "project-blok-6", "company-s-profile"]);
  const isVisibleRepo = name => !hiddenRepos.has(name.toLowerCase());
  DATA.projects = DATA.projects.filter(project => isVisibleRepo(project.repoName));
  const THEME_KEY = "hugo-portfolio-theme";
  const LANG_KEY = "hugo-portfolio-lang";

  const state = {
    lang: localStorage.getItem(LANG_KEY) === "id" ? "id" : "en",
    theme: document.documentElement.getAttribute("data-theme") || "light",
    page: document.body.getAttribute("data-page") || "about",
    projectFilter: {
      category: "all",
      language: "all",
      query: ""
    },
    repoFilter: {
      language: "all",
      sort: "updated",
      query: ""
    },
    repos: DATA.projects.map((p) => ({ ...p })),
    profileStats: {
      publicRepos: DATA.projects.length,
      followers: DATA.profile.followers,
      following: DATA.profile.following
    },
    syncStatus: "snapshot", // snapshot | loading | synced | error
    searchActiveIndex: 0,
    lastFocusedEl: null
  };

  /* Clean inline SVG icons (consistent stroke weight, aria-hidden) */
  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/></svg>',
    printer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    fileText: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>'
  };

  function t(key) {
    return (DATA.ui[state.lang] && DATA.ui[state.lang][key]) || DATA.ui.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function titleCaseWord(word) {
    if (!word) return "";
    return word.charAt(0).toUpperCase() + word.slice(1);
  }
  function langColor(langName) {
    return DATA.languageColors[langName] || "#767680";
  }

  function formatDate(iso) {
    if (!iso) return "";
    const parts = iso.split("-");
    if (parts.length < 2) return iso;
    const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthsId = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    const idx = parseInt(parts[1], 10) - 1;
    const list = state.lang === "id" ? monthsId : monthsEn;
    return (list[idx] || parts[1]) + " " + parts[0];
  }

  /* ==========================================================================
     Theme Management
     ========================================================================== */
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      btn.setAttribute("aria-label", t("toggleTheme"));
      btn.setAttribute("title", t("toggleTheme"));
    }
  }

  /* ==========================================================================
     Language Management
     ========================================================================== */
  const CHAT_KEY = "hugo-portfolio-chat-history";
  const chatState = {
    open: false,
    loading: false,
    error: "",
    lastPrompt: "",
    messages: loadChatHistory()
  };

  function loadChatHistory() {
    try {
      const raw = sessionStorage.getItem(CHAT_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(-20) : [];
    } catch (e) {
      return [];
    }
  }

  function saveChatHistory() {
    try {
      sessionStorage.setItem(CHAT_KEY, JSON.stringify(chatState.messages.slice(-20)));
    } catch (e) { }
  }

  function renderChatMarkdown(text) {
    const safe = escapeHtml(text || "");
    const parts = safe.split(/```(?:[a-zA-Z0-9_-]+)?\n?([\s\S]*?)```/g);
    let html = "";
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 1) {
        html += "<pre><code>" + parts[i].trim() + "</code></pre>";
      } else {
        const blocks = parts[i].trim().split(/\n{2,}/);
        blocks.forEach((block) => {
          if (!block.trim()) return;
          const lines = block.split("\n");
          const isList = lines.every((l) => /^\s*[-*]\s+/.test(l));
          const formatInline = (s) => s
            .replace(/`([^`]+)`/g, "<code>$1</code>")
            .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
            .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
          if (isList) {
            html += "<ul>" + lines.map((l) => "<li>" + formatInline(l.replace(/^\s*[-*]\s+/, "")) + "</li>").join("") + "</ul>";
          } else {
            html += "<p>" + lines.map(formatInline).join("<br>") + "</p>";
          }
        });
      }
    }
    return html || "<p></p>";
  }

  function renderChatWidget() {
    let launcher = document.getElementById("chatLauncherBtn");
    if (!launcher) {
      launcher = document.createElement("button");
      launcher.type = "button";
      launcher.id = "chatLauncherBtn";
      launcher.className = "chat-launcher";
      launcher.setAttribute("aria-controls", "chatPanel");
      document.body.appendChild(launcher);
      launcher.addEventListener("click", () => {
        chatState.open = !chatState.open;
        renderChatWidget();
        if (chatState.open) {
          const ta = document.getElementById("chatTextarea");
          if (ta) ta.focus();
        }
      });
    }
    launcher.setAttribute("aria-expanded", chatState.open ? "true" : "false");
    launcher.innerHTML = ICONS.chat + "<span>" + escapeHtml(t("chatButton")) + "</span>";

    let panel = document.getElementById("chatPanel");
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "chatPanel";
      panel.className = "chat-panel";
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "false");
      panel.setAttribute("aria-labelledby", "chatPanelTitle");
    panel.setAttribute("data-lenis-prevent", "");
    document.body.appendChild(panel);
    }

    panel.hidden = !chatState.open;
    if (!chatState.open) return;

    const prompts = (DATA.ui[state.lang] && DATA.ui[state.lang].chatPrompts) || DATA.ui.en.chatPrompts;
    let bodyHtml = '<div class="chat-msg chat-msg-assistant"><p>' + escapeHtml(t("chatWelcome")) + "</p></div>";

    if (!chatState.messages.length && !chatState.loading) {
      bodyHtml +=
        '<div class="chat-prompts">' +
        prompts.map((pr, idx) =>
          '<button type="button" class="chat-prompt-chip" data-chat-prompt="' + idx + '">' + escapeHtml(pr) + "</button>"
        ).join("") +
        "</div>";
    }

    chatState.messages.forEach((m) => {
      if (m.role === "user") {
        bodyHtml += '<div class="chat-msg chat-msg-user">' + escapeHtml(m.content).replace(/\n/g, "<br>") + "</div>";
      } else {
        bodyHtml += '<div class="chat-msg chat-msg-assistant">' + renderChatMarkdown(m.content) + "</div>";
      }
    });

    if (chatState.loading) {
      bodyHtml += '<div class="chat-msg chat-msg-assistant" aria-live="polite"><p>' + escapeHtml(t("chatThinking")) + "</p></div>";
    }

    if (chatState.error) {
      bodyHtml +=
        '<div class="chat-msg-error" role="alert">' +
        "<p>" + escapeHtml(chatState.error) + "</p>" +
        (chatState.lastPrompt ? '<button type="button" class="btn btn-compact" id="chatRetryBtn">' + escapeHtml(t("chatRetry")) + "</button>" : "") +
        "</div>";
    }

    const prevInput = document.getElementById("chatTextarea") ? document.getElementById("chatTextarea").value : "";

    panel.innerHTML =
      '<div class="chat-panel-header">' +
      '<div class="chat-panel-titles">' +
      '<h2 id="chatPanelTitle">' + escapeHtml(t("chatTitle")) + "</h2>" +
      "<p>" + escapeHtml(t("chatSubtitle")) + "</p>" +
      "</div>" +
      '<div class="chat-header-actions">' +
      '<button type="button" class="icon-btn" id="chatClearBtn" aria-label="' + escapeHtml(t("chatClear")) + '" title="' + escapeHtml(t("chatClear")) + '">' + ICONS.trash + "</button>" +
      '<button type="button" class="icon-btn" id="chatCloseBtn" aria-label="' + escapeHtml(t("chatClose")) + '" title="' + escapeHtml(t("chatClose")) + '">' + ICONS.close + "</button>" +
      "</div>" +
      "</div>" +
      '<div class="chat-messages" id="chatMessages" aria-live="polite">' + bodyHtml + "</div>" +
      '<form class="chat-form" id="chatForm">' +
      '<label for="chatTextarea" class="sr-only">' + escapeHtml(t("chatPlaceholder")) + "</label>" +
      '<textarea id="chatTextarea" class="chat-textarea" rows="1" placeholder="' + escapeHtml(t("chatPlaceholder")) + '"' + (chatState.loading ? " disabled" : "") + "></textarea>" +
      '<button type="submit" class="btn btn-primary chat-send-btn" id="chatSendBtn"' + (chatState.loading ? " disabled" : "") + ">" + escapeHtml(t("chatSend")) + "</button>" +
      "</form>";

    const textarea = document.getElementById("chatTextarea");
    if (textarea) textarea.value = prevInput;

    const msgBox = document.getElementById("chatMessages");
    if (msgBox) msgBox.scrollTop = msgBox.scrollHeight;

    document.getElementById("chatCloseBtn").addEventListener("click", () => {
      chatState.open = false;
      renderChatWidget();
      launcher.focus();
    });

    document.getElementById("chatClearBtn").addEventListener("click", () => {
      chatState.messages = [];
      chatState.error = "";
      chatState.lastPrompt = "";
      saveChatHistory();
      renderChatWidget();
      const ta = document.getElementById("chatTextarea");
      if (ta) ta.focus();
    });

    const retryBtn = document.getElementById("chatRetryBtn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        if (chatState.lastPrompt) {
          sendChatMessage(chatState.lastPrompt, true);
        }
      });
    }

    panel.querySelectorAll("[data-chat-prompt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-chat-prompt"), 10);
        if (prompts[idx]) sendChatMessage(prompts[idx], false);
      });
    });

    const form = document.getElementById("chatForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = textarea.value.trim();
      if (!text || chatState.loading) return;
      textarea.value = "";
      sendChatMessage(text, false);
    });

    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        form.requestSubmit();
      }
    });
  }

  async function sendChatMessage(text, isRetry) {
    chatState.error = "";
    chatState.lastPrompt = text;
    if (!isRetry) {
      chatState.messages.push({ role: "user", content: text });
      saveChatHistory();
    }
    chatState.loading = true;
    renderChatWidget();

    try {
      let res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chatState.messages.slice(-12) })
      });
      if (!res.ok && (res.status === 502 || res.status === 503)) {
        res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: chatState.messages.slice(-12) })
        });
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.reply) {
        throw new Error(t("chatErrUnavailable"));
      }
      chatState.messages.push({ role: "assistant", content: data.reply });
      chatState.lastPrompt = "";
      saveChatHistory();
    } catch (err) {
      chatState.error = err.message || t("chatErrUnavailable");
    } finally {
      chatState.loading = false;
      renderChatWidget();
      const ta = document.getElementById("chatTextarea");
      if (ta && chatState.open) ta.focus();
    }
  }

  function applyLanguage(lang) {
    state.lang = lang === "id" ? "id" : "en";
    localStorage.setItem(LANG_KEY, state.lang);
    document.documentElement.setAttribute("lang", state.lang);
    renderShell();
    renderCurrentPage();
    renderChatWidget();
  }

  const PAGE_ORDER = { about: 0, projects: 1, repositories: 2, cv: 3 };
  const PAGE_FILES = {
    "index.html": "about",
    "": "about",
    "projects.html": "projects",
    "repositories.html": "repositories",
    "cv.html": "cv"
  };
  const pageCache = new Map();
  let navSeq = 0;

  function resolveInternalPage(href) {
    if (!href) return null;
    try {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return null;
      if (url.hash && url.pathname === window.location.pathname) return null;
      const file = url.pathname.split("/").pop() || "";
      if (Object.prototype.hasOwnProperty.call(PAGE_FILES, file)) {
        return { url: url.href, path: file || "index.html", page: PAGE_FILES[file] };
      }
    } catch (e) {}
    return null;
  }

  async function fetchPageData(targetUrl) {
    if (pageCache.has(targetUrl)) return pageCache.get(targetUrl);
    const res = await fetch(targetUrl, { headers: { "X-Requested-With": "seamless-tabs" } });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, "text/html");
    const main = doc.getElementById("mainContent");
    if (!main) throw new Error("Missing mainContent");
    const parsed = {
      title: doc.title,
      page: doc.body.getAttribute("data-page") || "about",
      mainHtml: main.innerHTML
    };
    pageCache.set(targetUrl, parsed);
    return parsed;
  }

  function updateTabIndicators(instant) {
    const activeIdx = PAGE_ORDER[state.page] ?? 0;

    /* Desktop top nav sliding underline */
    const navList = document.getElementById("navLinksList");
    const indicator = document.getElementById("navActiveIndicator");
    if (navList && indicator) {
      const activeLink = navList.querySelector('a[aria-current="page"]');
      if (activeLink) {
        const left = activeLink.offsetLeft + 11;
        const width = Math.max(0, activeLink.offsetWidth - 22);
        if (instant) {
          indicator.style.transition = "none";
        }
        indicator.style.transform = "translateX(" + left + "px)";
        indicator.style.width = width + "px";
        indicator.style.opacity = "1";
        if (instant) {
          void indicator.offsetWidth;
          indicator.style.transition = "";
        }
      }
    }

    /* Mobile bottom nav sliding top pill */
    const mobInd = document.getElementById("mobileNavIndicator");
    if (mobInd) {
      if (instant) mobInd.style.transition = "none";
      mobInd.style.transform = "translateX(" + (activeIdx * 100) + "%)";
      if (instant) {
        void mobInd.offsetWidth;
        mobInd.style.transition = "";
      }
    }
  }

  function syncNavCurrentState() {
    document.querySelectorAll('#navLinksList a[data-nav-page], #mobileBottomNav a[data-nav-page]').forEach((a) => {
      const isCurrent = a.getAttribute("data-nav-page") === state.page;
      if (isCurrent) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });
    updateTabIndicators(false);
  }

  async function navigateSeamless(targetHref, pushHistory) {
    const info = resolveInternalPage(targetHref);
    if (!info) {
      window.location.href = targetHref;
      return;
    }
    if (info.page === state.page && pushHistory) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (window.location.protocol === "file:") {
      window.location.href = targetHref;
      return;
    }

    const mySeq = ++navSeq;
    const prevOrder = PAGE_ORDER[state.page] ?? 0;
    const nextOrder = PAGE_ORDER[info.page] ?? 0;
    const goingRight = nextOrder >= prevOrder;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const main = document.getElementById("mainContent");

    /* Immediately slide active tab indicator for instant tactile response */
    state.page = info.page;
    document.body.setAttribute("data-page", state.page);
    syncNavCurrentState();

    const fetchPromise = fetchPageData(info.url);

    if (main && !reduced) {
      main.classList.remove("tab-enter-from-right", "tab-enter-from-left");
      main.classList.add(goingRight ? "tab-exit-left" : "tab-exit-right");
    }

    try {
      const [pageData] = await Promise.all([
        fetchPromise,
        reduced ? Promise.resolve() : new Promise((r) => window.setTimeout(r, 155))
      ]);
      if (mySeq !== navSeq) return;

      if (pushHistory) {
        window.history.pushState({ page: pageData.page, url: info.url }, "", info.path);
      }

      document.title = pageData.title;
      state.page = pageData.page;
      document.body.setAttribute("data-page", state.page);

      if (main) {
        main.innerHTML = pageData.mainHtml;
        if (!reduced) {
          main.classList.remove("tab-exit-left", "tab-exit-right");
          main.classList.add(goingRight ? "tab-enter-from-right" : "tab-enter-from-left");
        }
      }

      if (window.PORTFOLIO_SCROLL && window.PORTFOLIO_SCROLL.scrollTop) {
        window.PORTFOLIO_SCROLL.scrollTop();
      } else {
        window.scrollTo(0, 0);
      }
      bindPageControls();
      renderCurrentPage();
      syncNavCurrentState();

      if (main && !reduced) {
        void main.offsetWidth;
        window.requestAnimationFrame(() => {
          main.classList.remove("tab-enter-from-right", "tab-enter-from-left");
        });
      }
    } catch (err) {
      window.location.href = info.url;
    }
  }

  function initSeamlessTabs() {
    if (window.location.protocol === "file:") return;

    /* Seed cache with current initial page */
    const currentMain = document.getElementById("mainContent");
    if (currentMain) {
      pageCache.set(window.location.href, {
        title: document.title,
        page: state.page,
        mainHtml: currentMain.innerHTML
      });
    }

    /* Prefetch internal tabs gently on hover / pointerenter for 0ms transitions */
    document.addEventListener("pointerenter", (e) => {
      const link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!link) return;
      const info = resolveInternalPage(link.getAttribute("href"));
      if (info && !pageCache.has(info.url)) {
        fetchPageData(info.url).catch(() => {});
      }
    }, true);

    /* Intercept normal left-clicks on internal portfolio pages */
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const info = resolveInternalPage(link.getAttribute("href"));
      if (!info) return;
      e.preventDefault();
      navigateSeamless(info.url, true);
    });

    /* Browser Back / Forward support */
    window.addEventListener("popstate", () => {
      navigateSeamless(window.location.href, false);
    });

    window.addEventListener("resize", () => {
      updateTabIndicators(true);
    });
  }

  function bindPageControls() {
    initProjectsControls();
    initReposControls();
    initCvControls();
  }

  /* ==========================================================================
     Shared Header, Footer, Modals & Seamless Navigation Shell
     ========================================================================== */
  function renderShell() {
    const skipEl = document.querySelector(".skip-link");
    if (skipEl) skipEl.textContent = t("skipToContent");

    const navItems = [
      { id: "about", href: "index.html", label: t("navAbout"), shortLabel: t("navAbout"), icon: ICONS.user },
      { id: "projects", href: "projects.html", label: t("navProjects"), shortLabel: t("navProjects"), icon: ICONS.folder },
      { id: "repositories", href: "repositories.html", label: t("navRepos"), shortLabel: t("navReposShort"), icon: ICONS.code },
      { id: "cv", href: "cv.html", label: t("navCv"), shortLabel: t("navCv"), icon: ICONS.fileText }
    ];

    const header = document.getElementById("siteHeader");
    if (header) {
      header.innerHTML =
        '<div class="nav-container">' +
        '<a href="index.html" class="site-brand"><strong>' + escapeHtml(DATA.profile.firstName) + "</strong> " + escapeHtml(DATA.profile.restName) + "</a>" +
        '<div class="nav-right">' +
        '<nav aria-label="Primary navigation">' +
        '<ul class="nav-links" id="navLinksList">' +
        navItems.map((item) =>
          '<li><a href="' + item.href + '" data-nav-page="' + item.id + '"' + (state.page === item.id ? ' aria-current="page"' : "") + ">" + escapeHtml(item.label) + "</a></li>"
        ).join("") +
        '<span class="nav-active-indicator" id="navActiveIndicator" aria-hidden="true"></span>' +
        "</ul>" +
        "</nav>" +
        '<div class="nav-controls">' +
        '<button type="button" class="icon-btn" id="openSearchBtn" aria-label="' + escapeHtml(t("openSearch")) + '" title="' + escapeHtml(t("openSearch")) + '">' +
        ICONS.search + '<span class="search-kbd">Ctrl K</span>' +
        "</button>" +
        '<button type="button" class="icon-btn lang-btn" id="langToggleBtn" aria-label="' + escapeHtml(t("toggleLang")) + '" title="' + escapeHtml(t("toggleLang")) + '">' +
        (state.lang === "en" ? "EN" : "ID") +
        "</button>" +
        '<button type="button" class="icon-btn" id="themeToggleBtn" aria-pressed="' + (state.theme === "dark" ? "true" : "false") + '" aria-label="' + escapeHtml(t("toggleTheme")) + '" title="' + escapeHtml(t("toggleTheme")) + '">' +
        (state.theme === "dark" ? ICONS.sun : ICONS.moon) +
        "</button>" +
        "</div>" +
        "</div>" +
        "</div>";

      document.getElementById("themeToggleBtn").addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });

      document.getElementById("langToggleBtn").addEventListener("click", () => {
        applyLanguage(state.lang === "en" ? "id" : "en");
      });

      document.getElementById("openSearchBtn").addEventListener("click", (e) => {
        openSearchModal(e.currentTarget);
      });
    }

    let mobileNav = document.getElementById("mobileBottomNav");
    if (!mobileNav) {
      mobileNav = document.createElement("nav");
      mobileNav.id = "mobileBottomNav";
      mobileNav.className = "mobile-bottom-nav";
      mobileNav.setAttribute("aria-label", "Mobile navigation");
      document.body.appendChild(mobileNav);
    }
    mobileNav.innerHTML =
      '<span class="mobile-nav-indicator" id="mobileNavIndicator" aria-hidden="true"></span>' +
      navItems.map((item) =>
        '<a class="mobile-nav-link" href="' + item.href + '" data-nav-page="' + item.id + '"' + (state.page === item.id ? ' aria-current="page"' : "") + ">" +
        item.icon +
        "<span>" + escapeHtml(item.shortLabel) + "</span>" +
        "</a>"
      ).join("");

    window.requestAnimationFrame(() => updateTabIndicators(true));

    const footer = document.getElementById("siteFooter");
    if (footer) {
      footer.innerHTML =
        '<div class="footer-inner">' +
        "<span>&copy; 2026 " + escapeHtml(DATA.profile.fullName) + "</span>" +
        "</div>";
    }
  }

  /* ==========================================================================
     Project Detail Modal
     ========================================================================== */
  function openProjectModal(projectId, triggerEl) {
    const project = state.repos.find((p) => p.id === projectId);
    const backdrop = document.getElementById("projectModal");
    if (!project || !backdrop) return;

    state.lastFocusedEl = triggerEl || document.activeElement;
    const features = project.features[state.lang] || project.features.en;
    const summary = project.summary[state.lang] || project.summary.en;

    backdrop.innerHTML =
      '<div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="projectModalTitle">' +
      '<div class="modal-header">' +
      '<h2 id="projectModalTitle">' + escapeHtml(project.name) + "</h2>" +
      '<button type="button" class="icon-btn" id="closeProjectModalBtn" aria-label="' + escapeHtml(t("modalClose")) + '">' + ICONS.close + "</button>" +
      "</div>" +
      '<div class="modal-body">' +
      (project.previewImage
        ? '<a class="modal-preview-link" href="' + escapeHtml(project.demoUrl || project.repoUrl) + '" target="_blank" rel="noopener noreferrer">' +
        '<img class="modal-preview-img" src="' + escapeHtml(project.previewImage) + '" alt="Website preview of ' + escapeHtml(project.name) + '" width="640" height="400">' +
        "</a>"
        : "") +
      '<div class="modal-meta-row">' +
      '<span class="lang-indicator"><span class="lang-dot" style="background:' + langColor(project.primaryLanguage) + '"></span>' + escapeHtml(project.primaryLanguage) + "</span>" +
      "<span>" + escapeHtml(titleCaseWord(project.category)) + "</span>" +
      "<span>" + escapeHtml(project.repoName) + "</span>" +
      "<span>" + escapeHtml(formatDate(project.updatedAt)) + "</span>" +
      "</div>" +
      "<p>" + escapeHtml(summary) + "</p>" +
      '<div class="project-tags">' +
      project.stack.map((s) => '<span class="tag-chip">' + escapeHtml(s) + "</span>").join("") +
      "</div>" +
      '<h3 style="margin:14px 0 6px;font-size:0.95rem;font-family:var(--font-serif);">' + escapeHtml(t("modalFeatures")) + "</h3>" +
      '<ul class="modal-features">' +
      features.map((f) => "<li>" + escapeHtml(f) + "</li>").join("") +
      "</ul>" +
      '<div class="modal-footer">' +
      '<a class="btn btn-primary" href="' + escapeHtml(project.repoUrl) + '" target="_blank" rel="noopener noreferrer">' + ICONS.github + "<span>" + escapeHtml(t("modalOpenRepo")) + "</span></a>" +
      (project.demoUrl
        ? '<a class="btn" href="' + escapeHtml(project.demoUrl) + '" target="_blank" rel="noopener noreferrer">' + ICONS.globe + "<span>" + escapeHtml(t("modalOpenDemo")) + "</span></a>"
        : "") +
      "</div>" +
      "</div>" +
      "</div>";

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (window.PORTFOLIO_SCROLL) window.PORTFOLIO_SCROLL.setPaused(true);

    const closeBtn = document.getElementById("closeProjectModalBtn");
    closeBtn.addEventListener("click", closeModals);
    closeBtn.focus();
  }

  /* ==========================================================================
     Search Modal (Ctrl+K)
     ========================================================================== */
  function buildSearchItems() {
    const pages = [
      { kind: "PAGE", title: t("navAbout"), sub: DATA.profile.fullName, href: "index.html" },
      { kind: "PAGE", title: t("navProjects"), sub: t("projectsSubtitle"), href: "projects.html" },
      { kind: "PAGE", title: t("navRepos"), sub: t("reposSubtitle"), href: "repositories.html" },
      { kind: "PAGE", title: t("navCv"), sub: t("cvSubtitle"), href: "cv.html" }
    ];
    const projects = DATA.projects.map((p) => ({
      kind: p.category.toUpperCase(),
      title: p.name,
      sub: p.stack.join(", "),
      projectId: p.id,
      searchBlob: (p.name + " " + p.repoName + " " + p.stack.join(" ") + " " + p.summary.en + " " + p.summary.id).toLowerCase()
    }));
    return pages.map((pg) => ({
      ...pg,
      searchBlob: (pg.title + " " + pg.sub).toLowerCase()
    })).concat(projects);
  }

  function openSearchModal(triggerEl) {
    const backdrop = document.getElementById("searchModal");
    if (!backdrop) return;
    state.lastFocusedEl = triggerEl || document.activeElement;
    state.searchActiveIndex = 0;

    backdrop.innerHTML =
      '<div class="modal-dialog" role="dialog" aria-modal="true" aria-label="' + escapeHtml(t("openSearch")) + '">' +
      '<div class="search-input-row">' +
      ICONS.search +
      '<label for="searchModalInput" class="sr-only">' + escapeHtml(t("searchModalPlaceholder")) + "</label>" +
      '<input type="search" id="searchModalInput" class="search-modal-input" placeholder="' + escapeHtml(t("searchModalPlaceholder")) + '" autocomplete="off">' +
      '<button type="button" class="icon-btn" id="closeSearchModalBtn" aria-label="' + escapeHtml(t("modalClose")) + '">' + ICONS.close + "</button>" +
      "</div>" +
      '<ul class="search-results-list" id="searchResultsList" role="listbox"></ul>' +
      '<div class="search-modal-foot">' +
      "<span>" + escapeHtml(t("searchHintNav")) + "</span>" +
      "<span>" + escapeHtml(t("searchHintEsc")) + "</span>" +
      "</div>" +
      "</div>";

    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (window.PORTFOLIO_SCROLL) window.PORTFOLIO_SCROLL.setPaused(true);

    const input = document.getElementById("searchModalInput");
    const closeBtn = document.getElementById("closeSearchModalBtn");
    closeBtn.addEventListener("click", closeModals);

    function renderList() {
      const q = input.value.trim().toLowerCase();
      const all = buildSearchItems();
      const matches = q ? all.filter((item) => item.searchBlob.includes(q)) : all.slice(0, 8);
      const list = document.getElementById("searchResultsList");
      if (!matches.length) {
        list.innerHTML = '<li style="padding:20px 14px;color:var(--text-muted);font-size:0.9rem;text-align:center;">' + escapeHtml(t("searchNoResults")) + "</li>";
        return;
      }
      if (state.searchActiveIndex >= matches.length) state.searchActiveIndex = 0;

      list.innerHTML = matches.map((item, idx) =>
        '<li><button type="button" class="search-result-btn' + (idx === state.searchActiveIndex ? " is-active" : "") + '" data-idx="' + idx + '">' +
        "<span><span class=\"search-result-title\">" + escapeHtml(item.title) + "</span><span class=\"search-result-sub\">" + escapeHtml(item.sub) + "</span></span>" +
        '<span class="search-result-kind">' + escapeHtml(item.kind) + "</span>" +
        "</button></li>"
      ).join("");

      list.querySelectorAll(".search-result-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = matches[parseInt(btn.getAttribute("data-idx"), 10)];
          activateSearchItem(picked);
        });
      });

      list._matches = matches;
    }

    function activateSearchItem(item) {
      if (!item) return;
      closeModals();
      if (item.href) {
        navigateSeamless(item.href, true);
      } else if (item.projectId) {
        openProjectModal(item.projectId);
      }
    }

    input.addEventListener("input", () => {
      state.searchActiveIndex = 0;
      renderList();
    });

    input.addEventListener("keydown", (e) => {
      const list = document.getElementById("searchResultsList");
      const matches = (list && list._matches) || [];
      if (!matches.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.searchActiveIndex = (state.searchActiveIndex + 1) % matches.length;
        renderList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.searchActiveIndex = (state.searchActiveIndex - 1 + matches.length) % matches.length;
        renderList();
      } else if (e.key === "Enter") {
        e.preventDefault();
        activateSearchItem(matches[state.searchActiveIndex]);
      }
    });

    renderList();
    input.focus();
  }

  function closeModals() {
    const pm = document.getElementById("projectModal");
    const sm = document.getElementById("searchModal");
    if (pm) pm.hidden = true;
    if (sm) sm.hidden = true;
    document.body.style.overflow = "";
    if (window.PORTFOLIO_SCROLL) window.PORTFOLIO_SCROLL.setPaused(false);
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  function initGlobalModalHandlers() {
    ["projectModal", "searchModal"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("click", (e) => {
          if (e.target === el) closeModals();
        });
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const pm = document.getElementById("projectModal");
        const sm = document.getElementById("searchModal");
        if ((pm && !pm.hidden) || (sm && !sm.hidden)) {
          e.preventDefault();
          closeModals();
          return;
        }
        if (chatState.open) {
          e.preventDefault();
          chatState.open = false;
          renderChatWidget();
          const btn = document.getElementById("chatLauncherBtn");
          if (btn) btn.focus();
          return;
        }
        const navList = document.getElementById("navLinksList");
        const menuBtn = document.getElementById("menuToggleBtn");
        if (navList && navList.classList.contains("is-open")) {
          navList.classList.remove("is-open");
          if (menuBtn) {
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.innerHTML = ICONS.menu;
            menuBtn.focus();
          }
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearchModal();
      }
    });
  }

  /* ==========================================================================
     Page Renderers
     ========================================================================== */
  function renderCurrentPage() {
    if (state.page === "about") renderAboutPage();
    if (state.page === "projects") renderProjectsPage();
    if (state.page === "repositories") renderRepositoriesPage();
    if (state.page === "cv") renderCvPage();
    if (window.PORTFOLIO_SCROLL) window.PORTFOLIO_SCROLL.refresh();
  }

  function renderRoleHtml() {
    return (
      '<a class="school-link" href="' + escapeHtml(DATA.profile.schoolUrl) + '" target="_blank" rel="noopener noreferrer">' +
      escapeHtml(DATA.profile.school) +
      "</a>, " + escapeHtml(DATA.profile.major)
    );
  }

  /* 1. ABOUT PAGE */
  function renderAboutPage() {
    const roleEl = document.getElementById("aboutRole");
    if (roleEl) roleEl.innerHTML = renderRoleHtml();

    const bioEl = document.getElementById("aboutBio");
    if (bioEl) {
      bioEl.innerHTML =
        DATA.profile.bio[state.lang].map((p) => "<p>" + escapeHtml(p) + "</p>").join("") +
        '<div class="about-quick-links">' +
        '<a class="btn btn-primary" href="projects.html">' + escapeHtml(t("browseProjectsBtn")) + "</a>" +
        '<a class="btn" href="cv.html">' + escapeHtml(t("viewCvBtn")) + "</a>" +
        "</div>";
    }

    const newsTitleEl = document.getElementById("newsHeading");
    if (newsTitleEl) newsTitleEl.textContent = t("newsTitle");

    const newsBody = document.getElementById("newsTableBody");
    if (newsBody) {
      newsBody.innerHTML = DATA.news.map((item) =>
        "<tr>" +
        '<th scope="row">' + escapeHtml(item.date) + "</th>" +
        "<td>" + escapeHtml(item[state.lang]) + ' <button type="button" class="btn btn-compact" style="margin-left:6px;min-height:28px;padding:0 8px;" data-open-project="' + escapeHtml(item.projectId) + '">' + escapeHtml(t("detailsBtn")) + "</button></td>" +
        "</tr>"
      ).join("");
    }

    const selHeading = document.getElementById("selectedHeading");
    if (selHeading) selHeading.textContent = t("selectedTitle");

    const viewAllLink = document.getElementById("viewAllProjectsLink");
    if (viewAllLink) viewAllLink.textContent = t("viewAllProjects");

    const selList = document.getElementById("selectedProjectsList");
    if (selList) {
      const selected = DATA.projects.filter((p) => p.selected);
      selList.innerHTML = selected.map((p) =>
        '<li class="selected-item">' +
        '<div class="selected-abbr-col">' +
        (p.previewImage
          ? '<a class="selected-preview-link" href="' + escapeHtml(p.demoUrl || p.repoUrl) + '" target="_blank" rel="noopener noreferrer">' +
          '<img class="selected-preview-img" src="' + escapeHtml(p.previewImage) + '" alt="Website preview of ' + escapeHtml(p.name) + '" width="320" height="200" loading="lazy">' +
          "</a>"
          : "") +
        '<div class="selected-meta-row">' +
        '<span class="stack-abbr">' + escapeHtml(p.abbr) + "</span>" +
        '<span class="selected-date">' + escapeHtml(formatDate(p.updatedAt)) + "</span>" +
        "</div>" +
        "</div>" +
        "<div>" +
        '<h3 class="selected-title">' + escapeHtml(p.name) + "</h3>" +
        '<p class="selected-desc">' + escapeHtml(p.summary[state.lang]) + "</p>" +
        '<p class="selected-tech">' + escapeHtml(p.stack.join(" / ")) + "</p>" +
        '<div class="action-row">' +
        '<a class="btn btn-compact" href="' + escapeHtml(p.repoUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t("codeBtn")) + "</a>" +
        (p.demoUrl ? '<a class="btn btn-compact" href="' + escapeHtml(p.demoUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t("demoBtn")) + "</a>" : "") +
        '<button type="button" class="btn btn-compact" data-open-project="' + escapeHtml(p.id) + '">' + escapeHtml(t("detailsBtn")) + "</button>" +
        "</div>" +
        "</div>" +
        "</li>"
      ).join("");
    }

    const contactNote = document.getElementById("contactNote");
    if (contactNote) contactNote.textContent = DATA.profile.contactNote[state.lang];

    bindProjectDetailTriggers();
  }

  /* 2. PROJECTS PAGE */
  function renderProjectsPage() {
    const titleEl = document.getElementById("projectsTitle");
    const subEl = document.getElementById("projectsSubtitle");
    if (titleEl) titleEl.textContent = t("projectsTitle");
    if (subEl) subEl.textContent = t("projectsSubtitle");

    const filterAllBtn = document.getElementById("filterCatAll");
    const filterWorkBtn = document.getElementById("filterCatWork");
    const filterFunBtn = document.getElementById("filterCatFun");
    if (filterAllBtn) {
      filterAllBtn.textContent = t("filterAll") + " (" + DATA.projects.length + ")";
      filterAllBtn.setAttribute("aria-pressed", state.projectFilter.category === "all" ? "true" : "false");
    }
    if (filterWorkBtn) {
      filterWorkBtn.textContent = t("filterWork") + " (" + DATA.projects.filter(p => p.category === "work").length + ")";
      filterWorkBtn.setAttribute("aria-pressed", state.projectFilter.category === "work" ? "true" : "false");
    }
    if (filterFunBtn) {
      filterFunBtn.textContent = t("filterFun") + " (" + DATA.projects.filter(p => p.category === "fun").length + ")";
      filterFunBtn.setAttribute("aria-pressed", state.projectFilter.category === "fun" ? "true" : "false");
    }

    const langSelect = document.getElementById("projectLangSelect");
    if (langSelect) {
      const langs = Array.from(new Set(DATA.projects.map((p) => p.primaryLanguage)));
      const currentVal = state.projectFilter.language;
      langSelect.innerHTML =
        '<option value="all">' + escapeHtml(t("langAll")) + "</option>" +
        langs.map((l) => '<option value="' + escapeHtml(l) + '">' + escapeHtml(l) + "</option>").join("");
      langSelect.value = currentVal;
    }

    const searchInput = document.getElementById("projectSearchInput");
    if (searchInput) {
      searchInput.placeholder = t("searchPlaceholder");
      if (searchInput.value !== state.projectFilter.query) {
        searchInput.value = state.projectFilter.query;
      }
    }

    const q = state.projectFilter.query.trim().toLowerCase();
    const filtered = DATA.projects.filter((p) => {
      if (state.projectFilter.category !== "all" && p.category !== state.projectFilter.category) return false;
      if (state.projectFilter.language !== "all" && p.primaryLanguage !== state.projectFilter.language) return false;
      if (q) {
        const hay = (p.name + " " + p.repoName + " " + p.stack.join(" ") + " " + p.summary.en + " " + p.summary.id).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const summaryEl = document.getElementById("projectsCount");
    if (summaryEl) {
      summaryEl.textContent = t("showingCount")
        .replace("{shown}", String(filtered.length))
        .replace("{total}", String(DATA.projects.length));
    }

    const container = document.getElementById("projectsContainer");
    if (!container) return;

    if (!filtered.length) {
      container.innerHTML =
        '<div class="state-box">' +
        "<h3>" + escapeHtml(t("emptyProjectsTitle")) + "</h3>" +
        "<p>" + escapeHtml(t("emptyProjectsBody")) + "</p>" +
        '<button type="button" class="btn btn-primary" id="resetProjectFiltersBtn">' + escapeHtml(t("resetFilters")) + "</button>" +
        "</div>";
      document.getElementById("resetProjectFiltersBtn").addEventListener("click", () => {
        state.projectFilter = { category: "all", language: "all", query: "" };
        renderProjectsPage();
      });
      return;
    }

    const workItems = filtered.filter((p) => p.category === "work");
    const funItems = filtered.filter((p) => p.category === "fun");
    let html = "";

    if (workItems.length) {
      html +=
        '<section class="category-section" aria-labelledby="catWorkHeading">' +
        '<div class="category-heading"><h2 id="catWorkHeading">' + escapeHtml(t("workCategory")) + "</h2></div>" +
        '<div class="projects-grid-work">' +
        workItems.map((p) => renderProjectCard(p, false)).join("") +
        "</div>" +
        "</section>";
    }

    if (funItems.length) {
      html +=
        '<section class="category-section" aria-labelledby="catFunHeading">' +
        '<div class="category-heading"><h2 id="catFunHeading">' + escapeHtml(t("funCategory")) + "</h2></div>" +
        '<div class="projects-grid-fun">' +
        funItems.map((p) => renderProjectCard(p, true)).join("") +
        "</div>" +
        "</section>";
    }

    container.innerHTML = html;
    bindProjectDetailTriggers();
    if (window.PORTFOLIO_SCROLL) window.PORTFOLIO_SCROLL.refresh();
  }

  function projectPreview(p) {
    return (p.previewImage
        ? '<a class="project-preview-link" href="' + escapeHtml(p.demoUrl || p.repoUrl) + '" target="_blank" rel="noopener noreferrer">' +
        '<img class="project-preview-img" src="' + escapeHtml(p.previewImage) + '" alt="Website preview of ' + escapeHtml(p.name) + '" width="640" height="400" loading="lazy" decoding="async">' +
        "</a>"
        : "");
  }

  function renderProjectCard(p, isFun) {
    return (
      '<article class="project-card' + (isFun ? " project-card-fun" : "") + '">' +
      "<div>" +
      projectPreview(p) +
      '<div class="project-card-top">' +
      '<span class="lang-indicator"><span class="lang-dot" style="background:' + langColor(p.primaryLanguage) + '"></span>' + escapeHtml(p.primaryLanguage) + "</span>" +
      "<span>" + escapeHtml(formatDate(p.updatedAt)) + "</span>" +
      "</div>" +
      "<h3>" + escapeHtml(p.name) + "</h3>" +
      "<p>" + escapeHtml(p.summary[state.lang]) + "</p>" +
      '<div class="project-tags">' +
      p.stack.slice(0, isFun ? 3 : 5).map((tag) => '<span class="tag-chip">' + escapeHtml(tag) + "</span>").join("") +
      "</div>" +
      "</div>" +
      '<div class="action-row">' +
      '<a class="btn btn-compact" href="' + escapeHtml(p.repoUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t("codeBtn")) + "</a>" +
      (p.demoUrl ? '<a class="btn btn-compact" href="' + escapeHtml(p.demoUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t("demoBtn")) + "</a>" : "") +
      '<button type="button" class="btn btn-compact" data-open-project="' + escapeHtml(p.id) + '">' + escapeHtml(t("detailsBtn")) + "</button>" +
      "</div>" +
      "</article>"
    );
  }

  function initProjectsControls() {
    if (state.page !== "projects") return;
    [
      { id: "filterCatAll", val: "all" },
      { id: "filterCatWork", val: "work" },
      { id: "filterCatFun", val: "fun" }
    ].forEach((btnCfg) => {
      const btn = document.getElementById(btnCfg.id);
      if (btn) {
        btn.addEventListener("click", () => {
          state.projectFilter.category = btnCfg.val;
          renderProjectsPage();
        });
      }
    });

    const langSelect = document.getElementById("projectLangSelect");
    if (langSelect) {
      langSelect.addEventListener("change", (e) => {
        state.projectFilter.language = e.target.value;
        renderProjectsPage();
      });
    }

    const searchInput = document.getElementById("projectSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.projectFilter.query = e.target.value;
        renderProjectsPage();
      });
    }
  }

  /* 3. REPOSITORIES PAGE */
  function renderRepositoriesPage() {
    const titleEl = document.getElementById("reposTitle");
    const subEl = document.getElementById("reposSubtitle");
    if (titleEl) titleEl.textContent = t("reposTitle");
    if (subEl) subEl.textContent = t("reposSubtitle");

    const profileCard = document.getElementById("ghProfileCard");
    if (profileCard) {
      let statusText = t("syncSnapshot");
      if (state.syncStatus === "loading") statusText = t("syncing");
      if (state.syncStatus === "synced") statusText = t("syncSuccess");

      profileCard.innerHTML =
        '<img class="gh-avatar" src="' + escapeHtml(DATA.profile.avatar) + '" alt="' + escapeHtml(DATA.profile.fullName) + '" width="68" height="68">' +
        '<div class="gh-profile-info">' +
        '<h2><a href="' + escapeHtml(DATA.profile.githubUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(DATA.profile.handle) + "</a></h2>" +
        "<p>" + renderRoleHtml() + "</p>" +
        '<div class="gh-stats-row">' +
        "<span><strong>" + state.profileStats.publicRepos + "</strong> " + escapeHtml(t("reposPublicLabel")) + "</span>" +
        "<span><strong>" + state.profileStats.followers + "</strong> " + escapeHtml(t("reposFollowersLabel")) + "</span>" +
        "<span><strong>" + state.profileStats.following + "</strong> " + escapeHtml(t("reposFollowingLabel")) + "</span>" +
        "</div>" +
        "</div>" +
        "</div>" +
        '<div class="gh-sync-col">' +
        '<button type="button" class="btn" id="syncGithubBtn"' + (state.syncStatus === "loading" ? " disabled" : "") + ">" +
        ICONS.refresh + "<span>" + escapeHtml(state.syncStatus === "loading" ? t("syncing") : t("syncGithub")) + "</span>" +
        "</button>" +
        '<span class="sync-note">' + escapeHtml(statusText) + "</span>" +
        "</div>";

      document.getElementById("syncGithubBtn").addEventListener("click", syncLiveGithub);
    }

    const banner = document.getElementById("repoStatusBanner");
    if (banner) {
      if (state.syncStatus === "error") {
        banner.hidden = false;
        banner.innerHTML =
          "<span>" + escapeHtml(t("syncError")) + "</span>" +
          '<button type="button" class="btn btn-compact" id="retrySyncBtn">' + escapeHtml(t("retrySync")) + "</button>";
        document.getElementById("retrySyncBtn").addEventListener("click", syncLiveGithub);
      } else {
        banner.hidden = true;
      }
    }

    /* Compute real primary language share across the 14 original repositories */
    const counts = {};
    state.repos.forEach((r) => {
      const l = r.primaryLanguage || "Other";
      counts[l] = (counts[l] || 0) + 1;
    });
    const total = state.repos.length || 1;
    const sortedLangs = Object.entries(counts).sort((a, b) => b[1] - a[1]);

    const barEl = document.getElementById("langBar");
    const legendEl = document.getElementById("langLegend");
    if (barEl && legendEl) {
      barEl.innerHTML = sortedLangs.map(([langName, count]) =>
        '<div style="width:' + ((count / total) * 100).toFixed(1) + "%;background:" + langColor(langName) + ';" title="' + escapeHtml(langName + ": " + count) + '"></div>'
      ).join("");
      legendEl.innerHTML = sortedLangs.map(([langName, count]) =>
        '<span class="lang-indicator"><span class="lang-dot" style="background:' + langColor(langName) + '"></span>' + escapeHtml(langName) + " (" + count + ")</span>"
      ).join("");
    }

    const langSelect = document.getElementById("repoLangSelect");
    if (langSelect) {
      const current = state.repoFilter.language;
      langSelect.innerHTML =
        '<option value="all">' + escapeHtml(t("langAll")) + "</option>" +
        sortedLangs.map(([l]) => '<option value="' + escapeHtml(l) + '">' + escapeHtml(l) + "</option>").join("");
      langSelect.value = current;
    }

    const sortSelect = document.getElementById("repoSortSelect");
    if (sortSelect) {
      sortSelect.innerHTML =
        '<option value="updated">' + escapeHtml(t("sortUpdated")) + "</option>" +
        '<option value="stars">' + escapeHtml(t("sortStars")) + "</option>" +
        '<option value="name">' + escapeHtml(t("sortName")) + "</option>";
      sortSelect.value = state.repoFilter.sort;
    }

    const searchInput = document.getElementById("repoSearchInput");
    if (searchInput) {
      searchInput.placeholder = t("searchPlaceholder");
      if (searchInput.value !== state.repoFilter.query) {
        searchInput.value = state.repoFilter.query;
      }
    }

    const grid = document.getElementById("reposContainer");
    if (!grid) return;

    if (state.syncStatus === "loading") {
      grid.innerHTML =
        '<div class="skeleton-grid" aria-busy="true" aria-label="' + escapeHtml(t("syncing")) + '">' +
        [1, 2, 3, 4].map(() =>
          '<div class="skeleton-card"><div class="skeleton-line short"></div><div class="skeleton-line long"></div><div class="skeleton-line long"></div></div>'
        ).join("") +
        "</div>";
      return;
    }

    const q = state.repoFilter.query.trim().toLowerCase();
    let list = state.repos.filter((r) => {
      if (state.repoFilter.language !== "all" && r.primaryLanguage !== state.repoFilter.language) return false;
      if (q) {
        const hay = (r.repoName + " " + r.name + " " + r.primaryLanguage + " " + r.summary.en + " " + r.summary.id).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.repoFilter.sort === "stars") {
      list.sort((a, b) => (b.stars - a.stars) || b.updatedAt.localeCompare(a.updatedAt));
    } else if (state.repoFilter.sort === "name") {
      list.sort((a, b) => a.repoName.localeCompare(b.repoName));
    } else {
      list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    }

    if (!list.length) {
      grid.innerHTML =
        '<div class="state-box">' +
        "<h3>" + escapeHtml(t("emptyReposTitle")) + "</h3>" +
        "<p>" + escapeHtml(t("emptyReposBody")) + "</p>" +
        '<button type="button" class="btn btn-primary" id="resetRepoFiltersBtn">' + escapeHtml(t("resetFilters")) + "</button>" +
        "</div>";
      document.getElementById("resetRepoFiltersBtn").addEventListener("click", () => {
        state.repoFilter = { language: "all", sort: "updated", query: "" };
        renderRepositoriesPage();
      });
      return;
    }

    grid.innerHTML =
      '<div class="repos-grid">' +
      list.map((r) =>
        '<article class="repo-card">' +
        "<div>" +
        projectPreview(r) +
        '<div class="repo-header">' +
        '<a class="repo-name" href="' + escapeHtml(r.repoUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(r.repoName) + "</a>" +
        '<span class="repo-scope">' + escapeHtml(titleCaseWord(r.category)) + "</span>" +
        "</div>" +
        '<p class="repo-desc">' + escapeHtml(r.summary[state.lang]) + "</p>" +
        "</div>" +
        '<div class="repo-footer">' +
        '<div class="repo-meta-left">' +
        '<span class="lang-indicator"><span class="lang-dot" style="background:' + langColor(r.primaryLanguage) + '"></span>' + escapeHtml(r.primaryLanguage) + "</span>" +
        '<span class="repo-stat" aria-label="Stars">' + ICONS.star + " " + r.stars + "</span>" +
        "<span>" + escapeHtml(formatDate(r.updatedAt)) + "</span>" +
        "</div>" +
        '<button type="button" class="btn btn-compact" data-open-project="' + escapeHtml(r.id) + '">' + escapeHtml(t("detailsBtn")) + "</button>" +
        "</div>" +
        "</article>"
      ).join("") +
      "</div>";

    bindProjectDetailTriggers();
  }

  const curated = new Map(DATA.projects.map(p => [p.repoName.toLowerCase(), p]));
  let syncing = false;
  let lastCheck = 0;
  let profileChecked = 0;

  function githubProject(repo) {
    const saved = curated.get(repo.name.toLowerCase());
    const language = repo.language || saved?.primaryLanguage || "Other";
    const stack = [language, ...(repo.topics || [])];
    return {
      id: repo.name, name: repo.name, repoName: repo.name, category: "work",
      stack, abbr: language, demoUrl: "",
      summary: {
        en: repo.description || "Public " + language + " project on GitHub.",
        id: repo.description || "Proyek " + language + " publik di GitHub."
      },
      features: { en: stack, id: stack },
      ...saved,
      repoUrl: repo.html_url,
      stars: repo.stargazers_count, forks: repo.forks_count,
      primaryLanguage: language,
      createdAt: repo.created_at.slice(0, 10),
      updatedAt: (repo.pushed_at || repo.updated_at).slice(0, 10)
    };
  }

  async function syncLiveGithub(event) {
    const manual = event?.type === "click";
    if (syncing || document.hidden || (!manual && Date.now() - lastCheck < 90000)) return;
    syncing = true;
    lastCheck = Date.now();
    const base = "https://api.github.com/users/" + DATA.profile.handle;
    const options = { cache: "no-cache", signal: AbortSignal.timeout(15000) };
    try {
      if (manual) {
        state.syncStatus = "loading";
        renderRepositoriesPage();
      }
      const repos = [];
      let url = base + "/repos?per_page=100&type=owner&sort=pushed";
      while (url) {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error("GitHub " + response.status);
        const page = await response.json();
        repos.push(...page.filter(repo => isVisibleRepo(repo.name)));
        url = response.headers.get("link")?.match(/<([^>]+)>; rel="next"/)?.[1];
      }
      if (manual || lastCheck - profileChecked > 3600000) {
        profileChecked = lastCheck;
        const user = await fetch(base, options).then(r => r.ok ? r.json() : null).catch(() => null);
        if (user) Object.assign(state.profileStats, { followers: user.followers, following: user.following });
      }
      state.profileStats.publicRepos = repos.length;
      state.repos = repos.map(githubProject);
      const projects = repos.filter(r => !r.fork).map(githubProject);
      const changed = JSON.stringify(projects) !== JSON.stringify(DATA.projects);
      DATA.projects = projects;
      state.syncStatus = "synced";
      if (changed || state.page === "repositories") renderCurrentPage();
    } catch (err) {
      state.syncStatus = "error";
      if (state.page === "repositories") renderRepositoriesPage();
    } finally {
      syncing = false;
    }
  }

  function initReposControls() {
    if (state.page !== "repositories") return;
    const langSelect = document.getElementById("repoLangSelect");
    const sortSelect = document.getElementById("repoSortSelect");
    const searchInput = document.getElementById("repoSearchInput");

    if (langSelect) {
      langSelect.addEventListener("change", (e) => {
        state.repoFilter.language = e.target.value;
        renderRepositoriesPage();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        state.repoFilter.sort = e.target.value;
        renderRepositoriesPage();
      });
    }
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.repoFilter.query = e.target.value;
        renderRepositoriesPage();
      });
    }
  }

  /* 4. CV PAGE (ATS Glints-style Sheet) */
  function formatPeriod(startIso, endIso) {
    const start = formatDate(startIso);
    const end = formatDate(endIso);
    if (!start || start === end) return "(" + end + ")";
    return "(" + start + " - " + end + ")";
  }

  function renderCvPage() {
    const titleEl = document.getElementById("cvTitle");
    const subEl = document.getElementById("cvSubtitle");
    const printBtn = document.getElementById("printCvBtn");
    if (titleEl) titleEl.textContent = t("cvTitle");
    if (subEl) subEl.textContent = t("cvSubtitle");
    if (printBtn) printBtn.innerHTML = ICONS.printer + "<span>" + escapeHtml(t("printCv")) + "</span>";

    const sheet = document.getElementById("cvSheet");
    if (!sheet) return;

    const p = DATA.profile;
    const keyProjects = Object.keys(DATA.cv.highlights)
      .map(name => DATA.projects.find(p => p.repoName === name)).filter(Boolean);

    const expHtml = keyProjects.map((proj) => {
      return (
        '<div class="cv-exp-item">' +
        '<div class="cv-exp-top">' +
        '<h3 class="cv-exp-title">' + '<a class="cv-school-link" href="' + escapeHtml(proj.repoUrl) + '">' + escapeHtml(proj.name) + "</a></h3>" +
        '<span class="cv-exp-date">' + escapeHtml(formatPeriod(proj.createdAt, proj.updatedAt)) + "</span>" +
        "</div>" +
        '<p class="cv-exp-sub">' + escapeHtml(proj.stack.slice(0, 4).join(", ")) + "</p>" +
        '<p class="cv-summary-text">' + escapeHtml(DATA.cv.highlights[proj.repoName][state.lang]) + "</p>" +
        (proj.demoUrl ? '<a class="cv-demo" href="' + escapeHtml(proj.demoUrl) + '">' +
          escapeHtml(new URL(proj.demoUrl).hostname) + ' &#8599;</a>' : "") +
        "</div>"
      );
    }).join("");

    const skillsHtml = DATA.cv.skills.map((row) =>
      '<div class="cv-skill-group">' +
      '<p class="cv-skill-label">' + escapeHtml(row.group[state.lang]) + "</p>" +
      '<p class="cv-skill-items">' + escapeHtml(row.items) + "</p>" +
      "</div>"
    ).join("");

    const eduHtml = DATA.cv.education.map((edu) => {
      const schoolLabel = edu.url
        ? '<a class="cv-school-link" href="' + escapeHtml(edu.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(edu.school) + "</a>"
        : escapeHtml(edu.school);
      return (
        '<div class="cv-edu-item">' +
        '<p class="cv-edu-school">' + schoolLabel + ' <span class="cv-years">(' + escapeHtml(edu.years[state.lang]) + ")</span></p>" +
        '<p class="cv-edu-detail">' + escapeHtml(edu.detail[state.lang]) + "</p>" +
        "</div>"
      );
    }).join("");

    sheet.innerHTML =
      '<div class="cv-doc-header">' +
      '<h2 class="cv-doc-name">' + escapeHtml(p.fullName) + "</h2>" +
      '<p class="cv-doc-role">' + escapeHtml(DATA.cv.headline[state.lang]) + "</p>" +
      '<p class="cv-doc-contact">' +
      '<a href="mailto:' + escapeHtml(p.email) + '">' + escapeHtml(p.email) + "</a><span class='cv-contact-separator'> | </span>" +
      '<a href="tel:' + escapeHtml(p.phoneRaw) + '">' + escapeHtml(p.phone) + "</a>" +
      "</p>" +
      '<p class="cv-doc-contact">' +
      '<a href="' + escapeHtml(p.githubUrl) + '" target="_blank" rel="noopener noreferrer">github.com/' + escapeHtml(p.handle) + "</a><span class='cv-contact-separator'> | </span>" +
      '<a href="' + escapeHtml(p.websiteUrl) + '" target="_blank" rel="noopener noreferrer">hugoporto.vercel.app</a>' +
      "</p>" +
      "</div>" +
      '<div class="cv-primary"><section class="cv-block" aria-labelledby="cvSummaryHeading">' +
      '<h2 class="cv-block-title" id="cvSummaryHeading">' + escapeHtml(t("cvSummaryTitle")) + "</h2>" +
      '<p class="cv-summary-text">' + escapeHtml(DATA.cv.summary[state.lang]) + "</p>" +
      "</section>" +
      '<section class="cv-block" aria-labelledby="cvExpHeading">' +
      '<h2 class="cv-block-title" id="cvExpHeading">' + escapeHtml(t("cvExperienceTitle")) + "</h2>" +
      expHtml +
      "</section>" +
      '</div><div class="cv-secondary"><section class="cv-block" aria-labelledby="cvSkillsHeading">' +
      '<h2 class="cv-block-title" id="cvSkillsHeading">' + escapeHtml(t("cvSkillsTitle")) + "</h2>" +
      skillsHtml +
      "</section>" +
      '<section class="cv-block" aria-labelledby="cvEduHeading">' +
      '<h2 class="cv-block-title" id="cvEduHeading">' + escapeHtml(t("cvEducationTitle")) + "</h2>" +
      eduHtml +
      "</section></div>";
  }

  function initCvControls() {
    if (state.page !== "cv") return;
    const printBtn = document.getElementById("printCvBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        window.print();
      });
    }
  }

  function bindProjectDetailTriggers() {
    document.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.getAttribute("data-open-project");
        openProjectModal(id, e.currentTarget);
      });
    });
  }

  /* ==========================================================================
     Bootstrap
     ========================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.setAttribute("lang", state.lang);
    renderShell();
    initGlobalModalHandlers();
    initSeamlessTabs();
    bindPageControls();
    renderCurrentPage();
    renderChatWidget();
    syncLiveGithub();
    setInterval(syncLiveGithub, 90000);
    document.addEventListener("visibilitychange", syncLiveGithub);
  });
})();
