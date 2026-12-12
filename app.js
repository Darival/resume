(() => {
  const root = document.documentElement;
  const languageButtons = document.querySelectorAll("[data-lang]");
  const themeButton = document.querySelector(".theme");
  const systemTheme = matchMedia("(prefers-color-scheme: dark)");
  const copyButton = document.querySelector(".copy");
  const feedback = document.getElementById("feedback");
  let feedbackTimer;

  function save(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // The controls still work when browser storage is disabled.
    }
  }

  function setLanguage(language) {
    const labels = window.SITE_TRANSLATIONS[language];
    root.lang = language;
    languageButtons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    });
    document.querySelectorAll("[data-i18n]").forEach(element => {
      const value = labels[element.dataset.i18n];
      if (element instanceof HTMLMetaElement) element.content = value;
      else if (element instanceof HTMLImageElement) element.alt = value;
      else element.textContent = value;
    });
    document.querySelectorAll("[data-label]").forEach(element => {
      const label = labels[element.dataset.label];
      element.setAttribute("aria-label", label);
      if (element instanceof HTMLButtonElement) element.title = label;
    });
    syncTheme();
    resetFeedback();
  }

  function syncTheme() {
    const scheme = root.style.colorScheme;
    const dark = scheme ? scheme === "dark" : systemTheme.matches;
    themeButton.setAttribute("aria-pressed", String(dark));
    themeButton.title = window.SITE_TRANSLATIONS[root.lang][dark ? "light" : "dark"];
    themeButton.querySelector("use").setAttribute("href", dark ? "assets/icons.svg#sun" : "assets/icons.svg#moon");
  }

  function resetFeedback() {
    clearTimeout(feedbackTimer);
    feedback.textContent = "";
    copyButton.querySelector("use").setAttribute("href", "assets/icons.svg#copy");
  }

  copyButton.addEventListener("click", async () => {
    resetFeedback();
    try {
      await navigator.clipboard.writeText(document.getElementById("email").textContent.trim());
      feedback.textContent = window.SITE_TRANSLATIONS[root.lang].copied;
      copyButton.querySelector("use").setAttribute("href", "assets/icons.svg#check");
    } catch {
      feedback.textContent = window.SITE_TRANSLATIONS[root.lang].copyFailed;
    }
    feedbackTimer = setTimeout(resetFeedback, 2200);
  });

  languageButtons.forEach(button => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.lang);
      save("site-language", button.dataset.lang);
    });
  });

  themeButton.addEventListener("click", () => {
    const next = themeButton.getAttribute("aria-pressed") === "true" ? "light" : "dark";
    root.style.colorScheme = next;
    save("site-theme", next);
    syncTheme();
  });
  systemTheme.addEventListener("change", syncTheme);

  let language = "es";
  try {
    if (localStorage.getItem("site-language") === "en") language = "en";
  } catch {}
  setLanguage(language);
  document.getElementById("year").textContent = String(new Date().getFullYear());
  document.querySelector(".preferences").hidden = false;
  copyButton.hidden = !navigator.clipboard?.writeText;
})();
