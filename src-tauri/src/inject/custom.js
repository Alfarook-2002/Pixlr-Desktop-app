// 1. Inject pure CSS immediately before <html> renders
(() => {
  const css = `
    html, body { background-color: #1d2023 !important; }

    /* Fullscreen transition splash covering the entire window cleanly */
    #__pake_switch_splash {
      position: fixed !important; inset: 0 !important; z-index: 1000 !important;
      background-color: #1d2023 !important; display: flex !important;
      flex-direction: column !important; align-items: center !important; justify-content: center !important;
      gap: 14px !important; opacity: 1 !important; transition: opacity 0.22s ease-out !important;
    }
    #__pake_switch_splash.fade-out { opacity: 0 !important; pointer-events: none !important; }
    #__pake_switch_splash img, #__pake_switch_splash svg {
      width: 56px !important; height: 56px !important; color: #ffffff !important;
      animation: pakeIconPulse 1.1s ease-in-out infinite !important;
    }
    #__pake_switch_splash span {
      color: rgba(255, 255, 255, 0.85) !important; font-family: "DM Sans", system-ui, sans-serif !important;
      font-size: 14px !important; font-weight: 500 !important;
    }
    @keyframes pakeIconPulse { 0%, 100% { transform: scale(1); opacity: 0.92; } 50% { transform: scale(1.08); opacity: 1; } }

    .sidebar-head a.logo, .header-bar-logo { pointer-events: none !important; cursor: default !important; }

    /* Hide unwanted UI elements, floating AI Prompt (.aip), and Collage promo blocks (keeps FAQ) */
    .header-bar-pricing,
    li:has(> a[href="/community/"]),
    li:has(> a[href="/image-generator/"]),
    li:has(> a[href="/video-generator/"]),
    li:has(> a[href="/audio-generator/"]),
    li:has(> a[href="/image-instruct-editor/"]),
    li:has(> a[href="/face-swap/"]),
    li:has(> a#head-more),
    #splash-content-text,
    #splash-tab-feed,
    #splash-drop-icon,
    #splash-open-generator,
    #splash-content-file-dropper a[href*="image-generator"],
    #splash-history-header,
    #user-dropdown a[href="/pricing/"],
    #user-dropdown a[href^="/community/"],
    #user-dropdown a[href="/support/"],
    footer .footer-grid ul:nth-child(1),
    footer .footer-grid ul:nth-child(2),
    footer .footer-grid ul:nth-child(4),
    footer .footer-grid ul:nth-child(3) li:has(> a[href="/agent/"]),
    footer .footer-social,
    .announce.news-dialog,
    .aip,
    #tool-add-element,
    #filter-list > li[data="glitch"],
    #ai-list > li:not([data="backdrop"]):not([data="remove-background"]):not([data="remove-object"]),
    main > .wrap > .nest,
    main > .wrap > .collage-types {
      display: none !important;
      pointer-events: none !important;
      visibility: hidden !important;
    }

    /* Reorder Filter drawer */
    #filter-list { display: flex !important; flex-direction: column !important; }
    #filter-list > li[data="hdr"] { order: 1 !important; }
    #filter-list > li[data="focus"] { order: 2 !important; }
    #filter-list > li[data="colorize"] { order: 3 !important; }
    #filter-list > li[data="dispersion"] { order: 4 !important; }
    #filter-list > li[data="reflect"] { order: 5 !important; }

    /* Arabic text alignment inside tool drawers & cards without breaking LTR sliders */
    html[lang="ar"] .tool-drawer .group > label:not(.switch):not(.subline):not(.split),
    html[lang="ar"] .tool-drawer .pad-10 > label:not(.switch):not(.subline):not(.split),
    html[lang="ar"] .tool-drawer .toggle > label:not(.switch):not(.subline):not(.split),
    html[lang="ar"] .tool-drawer .tip {
      display: block !important;
      direction: rtl !important;
      text-align: right !important;
    }
    html[lang="ar"] .panel-list .panel h2 {
      direction: rtl !important;
      text-align: right !important;
      padding-left: 36px !important;
      padding-right: 0 !important;
      line-height: 1.35 !important;
    }
    html[lang="ar"] .panel-list .panel h2 .icon {
      left: 10px !important;
      right: auto !important;
    }
    html[lang="ar"] .panel-list .panel p {
      direction: rtl !important;
      text-align: right !important;
    }
    /* Gaussian blur the "Friends" effect card image so people are obscured cleanly */
    #effect-list > div:has(img[src*="friends"]),
    #effect-list > li:has(img[src*="friends"]),
    #effect-list [data="friends"] {
      overflow: hidden !important;
    }
    #effect-list img[src*="friends"],
    #effect-list [data="friends"] img {
      filter: blur(18px) !important;
      transform: scale(1.18) !important;
    }
    /* Arabic-only: slider header (Arabic label flush right, number flush left) */
    html[lang="ar"] .range-box .info {
      display: flex !important;
      flex-direction: row !important;
      direction: rtl !important;
      justify-content: space-between !important;
      align-items: center !important;
      width: 100% !important;
    }
    html[lang="ar"] .range-box .info label {
      margin: 0 !important;
      text-align: right !important;
    }
    html[lang="ar"] .range-box .info input {
      width: 56px !important;
      margin: 0 !important;
      direction: ltr !important;
      text-align: left !important;
    }
    /* Arabic-only: right-align custom dropdown menus beneath the dropdown arrow */
    html[lang="ar"] .select-options,
    html[lang="ar"] .select-options li,
    html[lang="ar"] .select-options div,
    html[lang="ar"] .select-option,
    html[lang="ar"] .dropdown-menu,
    html[lang="ar"] .dropdown-menu li,
    html[lang="ar"] .dropdown-menu a,
    html[lang="ar"] .select-box .options,
    html[lang="ar"] .select-box .options > div {
      direction: rtl !important;
      text-align: right !important;
    }
    /* Arabic-only: right-align native <select> & Blend Mode options beneath the arrow */
    html[lang="ar"] select,
    html[lang="ar"] select option,
    html[lang="ar"] #layer-settings-blend-mode,
    html[lang="ar"] #layer-settings-blend-mode option {
      direction: rtl !important;
      text-align: right !important;
    }

    /* Arabic-only: split input rows (label flush right, number box flush left) */
    html[lang="ar"] label.split {
      display: flex !important;
      flex-direction: row !important;
      direction: rtl !important;
      justify-content: space-between !important;
      align-items: center !important;
      width: 100% !important;
    }
    html[lang="ar"] label.split input {
      direction: ltr !important;
      text-align: left !important;
    }

    /* Make the "Create new" dialog (.dialog) cleanly RTL without clipping right-edge tabs */
    html[lang="ar"] .dialog {
      direction: rtl !important;
    }
    html[lang="ar"] .dialog .title {
      text-align: center !important;
    }
    html[lang="ar"] .dialog #preset-type {
      direction: rtl !important;
      justify-content: flex-start !important;
      padding-right: 12px !important;
      box-sizing: border-box !important;
    }
    html[lang="ar"] .dialog #create-new-content {
      direction: rtl !important;
      justify-content: flex-start !important;
    }
    html[lang="ar"] .dialog .color-picker,
    html[lang="ar"] .dialog .color-picker * {
      direction: ltr !important;
    }


    footer .footer-bottom { justify-content: flex-end !important; }
    #splash-content-top, #history-content { justify-content: center !important; }
    #history-content .image-box img { max-width: 260px !important; object-fit: contain !important; }

    /* Splash 3 rounded buttons */
    #splash-content-file-dropper { display: flex !important; flex-direction: column !important; align-items: center !important; gap: 12px !important; }
    #splash-content-file-dropper > .top-10:not(#splash-open-quick) { display: contents !important; }
    #splash-open-new, #splash-open-image, #splash-open-collage {
      display: inline-flex !important; align-items: center !important; justify-content: center !important;
      gap: 10px !important; width: 260px !important; height: 44px !important; margin: 0 !important;
      padding: 0 22px !important; border-radius: 999px !important; font-size: 14px !important;
      font-weight: 600 !important; text-decoration: none !important; box-sizing: border-box !important; cursor: pointer !important;
    }
    #splash-open-image img { display: none !important; }
    #splash-open-new::before, #splash-open-image::before {
      content: "" !important; width: 18px !important; height: 18px !important; background-color: currentColor !important;
      -webkit-mask-size: contain !important; -webkit-mask-repeat: no-repeat !important; -webkit-mask-position: center !important; flex-shrink: 0 !important;
    }
    #splash-open-new::before { -webkit-mask-image: url("/img/icon/plus.svg") !important; }
    #splash-open-image::before { -webkit-mask-image: url("/img/tool/image.svg") !important; }
    #splash-open-collage svg { width: 18px !important; height: 18px !important; flex-shrink: 0 !important; }
    #splash-open-new { order: 1 !important; background: #0095ff !important; color: #ffffff !important; border: 1px solid #0095ff !important; }
    #splash-open-image, #splash-open-collage { background: rgba(255, 255, 255, 0.06) !important; color: #ffffff !important; border: 1px solid rgba(255, 255, 255, 0.25) !important; }
    #splash-open-image { order: 2 !important; }
    #splash-open-collage { order: 3 !important; }
    #splash-open-new:hover, #splash-open-image:hover, #splash-open-collage:hover { filter: brightness(1.12) !important; }
    #splash-open-quick { order: 4 !important; margin-top: 8px !important; }
  `;

  window.__pakeShowSwitchSplash = (iconHtml, label) => {
    const root = document.body || document.documentElement;
    if (!root || document.getElementById("__pake_switch_splash")) return false;
    const overlay = document.createElement("div");
    overlay.id = "__pake_switch_splash";
    overlay.innerHTML = `${iconHtml}<span>${label || ""}</span>`;
    root.appendChild(overlay);
    return true;
  };
  const boot = () => {
    const root = document.head || document.documentElement;
    if (!root) return false;
    if (!document.getElementById("__pake_pixlr_css")) {
      const style = document.createElement("style");
      style.id = "__pake_pixlr_css";
      style.textContent = css;
      root.appendChild(style);
    }
    try {
      const pending = sessionStorage.getItem("__pake_switch_payload");
      if (pending) {
        const { iconHtml, label } = JSON.parse(pending);
        window.__pakeShowSwitchSplash(iconHtml, label);
      }
    } catch (_) {}
    return true;
  };

  if (!boot()) {
    const obs = new MutationObserver(() => {
      if (boot()) obs.disconnect();
    });
    obs.observe(document, { childList: true });
  }
})();

// 2. Lightweight one-shot setup + Arabic option (LTR layout, no broken sliders)
window.addEventListener(
  "DOMContentLoaded",
  () => {
    if (location.hostname !== "pixlr.com") return;

    const existingSplash = document.getElementById("__pake_switch_splash");
    if (existingSplash) {
      sessionStorage.removeItem("__pake_switch_payload");
      requestAnimationFrame(() => {
        existingSplash.classList.add("fade-out");
        setTimeout(() => existingSplash.remove(), 240);
      });
    }

    document.addEventListener(
      "click",
      (e) => {
        const link = e.target.closest("nav menu a[href]");
        if (!link) return;
        const href = link.getAttribute("href");
        if (!href || href === location.pathname || href.startsWith("#")) return;
        const iconEl = link.querySelector("img, svg");
        const label =
          link.querySelector("span")?.textContent?.trim() ||
          link.getAttribute("tooltip") ||
          "";
        if (iconEl) {
          const payload = { iconHtml: iconEl.outerHTML, label };
          try {
            sessionStorage.setItem(
              "__pake_switch_payload",
              JSON.stringify(payload),
            );
          } catch (_) {}
          window.__pakeShowSwitchSplash?.(payload.iconHtml, payload.label);
        }
      },
      true,
    );

    const collageBtn = document.getElementById("splash-open-collage");
    const collageNavSvg = document.querySelector(
      'nav a[href="/photo-collage/"] svg',
    );
    if (collageBtn && collageNavSvg && !collageBtn.querySelector("svg")) {
      collageBtn.prepend(collageNavSvg.cloneNode(true));
    }

    window.openNews = () => {};
    try {
      const userSettings = JSON.parse(
        localStorage.getItem("user-settings") || "{}",
      );
      if (
        !userSettings.lastNewsCheck ||
        userSettings.lastNewsCheck < "2099-01-01T00:00:00Z"
      ) {
        userSettings.lastNewsCheck = "2099-01-01T00:00:00Z";
        localStorage.setItem("user-settings", JSON.stringify(userSettings));
      }
      for (const key of ["preferences", "user-settings", "pixlr-settings"]) {
        const raw = localStorage.getItem(key);
        if (raw && raw.startsWith("{")) {
          const obj = JSON.parse(raw);
          obj.performanceMode = true;
          obj.performance = true;
          obj.legacySave = true;
          obj.useLegacySave = true;
          obj.hideAiPrompt = true;
          localStorage.setItem(key, JSON.stringify(obj));
        }
      }
    } catch (_) {}

    setTimeout(() => {
      const btn = Array.from(document.querySelectorAll("button, a")).find(
        (el) =>
          el.textContent && el.textContent.trim().toLowerCase() === "reject",
      );
      if (btn) btn.click();
    }, 800);

    const isArabic = () => localStorage.getItem("__pake_lang") === "ar";
    const translateTree = (root = document.body) => {
      const dict = window.__PAKE_AR_DICT;
      if (!isArabic() || !dict || !root) return;

      // Build lowercase lookup map once so uppercase CSS/HTML labels (SPOT, OBJECT) match too
      if (!window.__PAKE_AR_LOWER) {
        window.__PAKE_AR_LOWER = {};
        for (const [k, v] of Object.entries(dict)) {
          window.__PAKE_AR_LOWER[k.toLowerCase()] = v;
        }
      }
      const lookup = (str) => {
        if (!str) return null;
        const t = str.trim();
        return dict[t] || window.__PAKE_AR_LOWER[t.toLowerCase()] || null;
      };

      if (typeof I18N_STRINGS !== "undefined") {
        for (const [k, v] of Object.entries(I18N_STRINGS)) {
          const ar = lookup(v);
          if (ar) I18N_STRINGS[k] = ar;
        }
      }

      const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT,
        null,
      );
      let node;
      while ((node = walker.nextNode())) {
        const tag = node.parentElement?.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA") continue;
        const trimmed = node.nodeValue.trim();
        const ar = lookup(trimmed);
        if (ar) node.nodeValue = node.nodeValue.replace(trimmed, ar);
      }

      // Also translate tooltip, title, and placeholder attributes
      root
        .querySelectorAll?.("[tooltip], [title], [placeholder]")
        .forEach((el) => {
          for (const attr of ["tooltip", "title", "placeholder"]) {
            const val = el.getAttribute(attr);
            const ar = lookup(val);
            if (ar) el.setAttribute(attr, ar);
          }
        });
    };

    if (isArabic()) {
      document.documentElement.lang = "ar";
      translateTree(document.body);
      const ddVal = document.querySelector(
        "#dropdown-language .user-dropdown-value",
      );
      if (ddVal) ddVal.textContent = "العربية";
    }

    const injectArabicOptions = () => {
      const langList = document.querySelector(".pref-language-list");
      if (langList && !langList.querySelector(".__pake-ar-opt")) {
        const arLink = document.createElement("a");
        arLink.href = "javascript:;";
        arLink.textContent = "العربية";
        arLink.className = isArabic()
          ? "active __pake-ar-opt"
          : "__pake-ar-opt";
        if (isArabic())
          langList
            .querySelectorAll("a")
            .forEach((a) => a.classList.remove("active"));
        arLink.addEventListener("click", (ev) => {
          ev.preventDefault();
          localStorage.setItem("__pake_lang", "ar");
          location.reload();
        });
        langList.querySelectorAll("a:not(.__pake-ar-opt)").forEach((a) => {
          a.addEventListener("click", () =>
            localStorage.setItem("__pake_lang", "en"),
          );
        });
        langList.prepend(arLink);
      }

      const ddLang = document.getElementById("dropdown-language");
      if (ddLang && !document.getElementById("__pake-dd-ar")) {
        const arItem = document.createElement("div");
        arItem.id = "__pake-dd-ar";
        arItem.className = "user-dropdown-item";
        arItem.innerHTML = `
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/></svg>
        <span>العربية</span>
        <span class="user-dropdown-value">${isArabic() ? "✓" : ""}</span>
      `;
        arItem.addEventListener("click", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          localStorage.setItem("__pake_lang", isArabic() ? "en" : "ar");
          location.reload();
        });
        ddLang.insertAdjacentElement("afterend", arItem);
      }
    };

    injectArabicOptions();
    document.addEventListener("click", (e) => {
      if (
        e.target.closest(
          "#head-settings, #head-language, #dropdown-language, #user-dropdown, .sheet-nav-item, .user-dropdown-item",
        )
      ) {
        setTimeout(() => {
          if (localStorage.getItem("__pake_prefs_applied") !== "1") {
            [
              "pref-performance-mode",
              "pref-legacy-save",
              "pref-hide-ai-prompt",
            ].forEach((id) => {
              const cb = document.getElementById(id);
              if (cb && !cb.checked)
                document.querySelector(`label[for="${id}"]`)?.click();
            });
            if (document.getElementById("pref-legacy-save")?.checked) {
              localStorage.setItem("__pake_prefs_applied", "1");
            }
          }
          injectArabicOptions();
        }, 200);
      }
    });
  },
  { once: true },
);
