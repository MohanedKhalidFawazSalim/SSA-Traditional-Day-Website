(() => {
  "use strict";

  const THEME_KEY = "sudanese-heritage-theme-v4";
  const screens = Array.from(document.querySelectorAll(".screen"));
  const welcome = document.getElementById("screen-welcome");
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-toggle-label");
  const themeIcon = document.getElementById("theme-toggle-icon");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const cultureFrame = document.getElementById("culture-frame");
  const musicFrame = document.getElementById("music-frame");

  function showScreen(screenId) {
    const target = document.getElementById(screenId);
    if (!target) return;

    screens.forEach((screen) => {
      const active = screen.id === screenId;
      screen.classList.toggle("screen--active", active);
      screen.setAttribute("aria-hidden", String(!active));
    });

    document.body.classList.toggle("in-embedded-app",
      screenId === "screen-culture-app" || screenId === "screen-music-app");
    document.body.dataset.activeScreen = screenId;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applyTheme(theme, save = true) {
    const isSudan = theme === "sudan";
    document.documentElement.dataset.theme = isSudan ? "sudan" : "light";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isSudan));
      themeToggle.setAttribute("aria-label", isSudan ? "العودة إلى الوضع الافتراضي" : "تفعيل وضع السودان");
      themeToggle.title = isSudan ? "العودة إلى الوضع الافتراضي" : "تفعيل وضع السودان";
    }
    if (themeLabel) themeLabel.textContent = isSudan ? "الوضع الافتراضي" : "وضع السودان";
    if (themeIcon) themeIcon.textContent = isSudan ? "☀" : "☾";
    if (themeColorMeta) themeColorMeta.content = isSudan ? "#F4F8F5" : "#FAF5ED";

    if (save) {
      try {
        localStorage.setItem(THEME_KEY, isSudan ? "sudan" : "default");
      } catch (error) {
        // Theme still works if browser storage is unavailable.
      }
    }
  }

  function createFloatingGreetings() {
    const container = document.getElementById("floating-greetings");
    if (!container) return;
    const phrases = [
      "حبابكم عشرة", "يا مرحب بيكم", "نورتونا", "مرحبتين حبابكم",
      "أهلين وسهلين", "الدار داركم", "شرفتونا", "انستنا",
      "حبابك مليون", "انست و شرفت", "شوب شوب", "كندي"
    ];
    const lanes = [6, 17, 29, 41, 54, 67, 79, 89, 23, 35, 63, 82];
    const colors = ["", "floating-word--gold", "floating-word--terracotta"];

    phrases.forEach((phrase, index) => {
      const word = document.createElement("span");
      word.className = `floating-word ${colors[index % colors.length]}`.trim();
      word.textContent = phrase;
      word.style.left = `${lanes[index % lanes.length]}%`;
      word.style.fontSize = `clamp(1rem, ${1.15 + (index % 4) * .28}vw + .5rem, 2.2rem)`;
      word.style.animationDuration = `${15 + (index % 5) * 3.2}s`;
      word.style.animationDelay = `${-(index * 2.1)}s`;
      word.style.setProperty("--word-opacity", (0.35 + (index % 3) * .16).toFixed(2));
      word.style.setProperty("--drift-x", `${(index % 2 === 0 ? 1 : -1) * (10 + (index % 3) * 8)}px`);
      container.appendChild(word);
    });
  }

  function openApp(appName) {
    const isCulture = appName === "culture";
    const frame = isCulture ? cultureFrame : musicFrame;
    if (!frame) return;

    if (!frame.dataset.loaded) {
      frame.src = isCulture ? "culture/index.html?v=merged-1" : "music/index.html?v=merged-1";
      frame.dataset.loaded = "true";
    }
    showScreen(isCulture ? "screen-culture-app" : "screen-music-app");
  }

  if (welcome) {
    welcome.addEventListener("click", () => showScreen("screen-main"));
    welcome.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showScreen("screen-main");
      }
    });
  }

  document.querySelectorAll("[data-target]").forEach((button) => {
    button.addEventListener("click", () => showScreen(button.dataset.target));
  });

  document.querySelectorAll("[data-open-app]").forEach((button) => {
    button.addEventListener("click", () => openApp(button.dataset.openApp));
  });

  window.addEventListener("message", (event) => {
    if (event.origin !== window.location.origin) return;
    if (event.data && event.data.type === "sudanese-heritage:return-home") {
      showScreen("screen-main");
    }
  });

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(document.documentElement.dataset.theme === "sudan" ? "default" : "sudan");
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === THEME_KEY) {
      applyTheme(event.newValue === "sudan" ? "sudan" : "default", false);
    }
  });

  let initialTheme = "default";
  try {
    initialTheme = localStorage.getItem(THEME_KEY) || "default";
  } catch (error) {
    // Use the default warm heritage palette.
  }
  applyTheme(initialTheme === "sudan" ? "sudan" : "default", false);
  createFloatingGreetings();
  showScreen("screen-welcome");
})();
