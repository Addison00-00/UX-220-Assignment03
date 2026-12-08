// AFTER / FORM — small interactions, no framework required.
(() => {
  const root = document.documentElement;
  const themeButton = document.getElementById("theme-toggle");
  const themeIcon = themeButton?.querySelector(".theme-icon");
  const themeLabel = themeButton?.querySelector(".theme-label");
  const menuButton = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav-links");

  function updateThemeButton() {
    const isDark = root.classList.contains("dark");
    if (themeIcon) themeIcon.textContent = isDark ? "☼" : "◐";
    if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
    themeButton?.setAttribute("aria-label", isDark ? "Switch to light colour theme" : "Switch to dark colour theme");
  }

  themeButton?.addEventListener("click", () => {
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    root.dataset.theme = next;
    localStorage.setItem("after-form-theme", next);
    updateThemeButton();
  });

  // If the visitor has not manually selected a theme, follow system changes.
  const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");
  systemPreference.addEventListener?.("change", (event) => {
    if (localStorage.getItem("after-form-theme")) return;
    root.classList.toggle("dark", event.matches);
    root.dataset.theme = event.matches ? "dark" : "light";
    updateThemeButton();
  });

  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav?.classList.toggle("is-open", open);
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.setAttribute("aria-label", "Open navigation");
    });
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  updateThemeButton();
})();
