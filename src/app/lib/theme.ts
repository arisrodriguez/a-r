export type Theme = "dark" | "light";

export const themeScript = `
(function () {
  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem("theme");
  } catch (e) {}
  try {
    var isDark =
      savedTheme === "dark" || savedTheme === "light"
        ? savedTheme === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  } catch (e) {}
})();
`;

export function getStoredTheme(): Theme | null {
  try {
    const theme = localStorage.getItem("theme");
    return theme === "dark" || theme === "light" ? theme : null;
  } catch {
    return null;
  }
}

export function setStoredTheme(theme: Theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Sin almacenamiento disponible, el tema sigue activo en memoria.
  }
}
