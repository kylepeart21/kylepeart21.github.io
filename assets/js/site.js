const THEME_KEY = "penbell-tech-note-theme";
const SIDEBAR_KEY = "penbell-tech-note-sidebar";

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    const next = theme === "dark" ? "라이트 모드" : "다크 모드";
    button.textContent = next;
    button.setAttribute("aria-label", next);
    button.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  });
}

applyTheme(currentTheme());

document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
  });
});

function currentSidebar() {
  return document.documentElement.getAttribute("data-sidebar") === "closed" ? "closed" : "open";
}

function applySidebar(state) {
  document.documentElement.setAttribute("data-sidebar", state);
  localStorage.setItem(SIDEBAR_KEY, state);
  document.querySelectorAll("[data-sidebar-toggle]").forEach((button) => {
    const open = state === "open";
    button.textContent = open ? "메뉴 닫기" : "메뉴 열기";
    button.setAttribute("aria-expanded", open ? "true" : "false");
    button.setAttribute("aria-label", open ? "왼쪽 메뉴 닫기" : "왼쪽 메뉴 열기");
  });
}

applySidebar(currentSidebar());

document.querySelectorAll("[data-sidebar-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    applySidebar(currentSidebar() === "open" ? "closed" : "open");
  });
});

document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
