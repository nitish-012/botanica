/* Botanica — appearance. Loaded in <head> so the chosen theme applies before the first paint.
 * "auto" follows the iPhone's Light/Dark setting; "light" or "dark" overrides it on this phone only. */
(function () {
  const KEY = "botanica-theme";
  const BG = { light: "#f7f4ee", dark: "#161513" };
  function current() {
    try { const t = localStorage.getItem(KEY); return t === "light" || t === "dark" ? t : "auto"; } catch { return "auto"; }
  }
  function apply(theme) {
    const root = document.documentElement;
    if (theme === "light" || theme === "dark") root.dataset.theme = theme;
    else delete root.dataset.theme;
    const dark = theme === "dark" || (theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? BG.dark : BG.light);
  }
  function set(theme) {
    try { if (theme === "light" || theme === "dark") localStorage.setItem(KEY, theme); else localStorage.removeItem(KEY); } catch {}
    apply(current());
  }
  apply(current());
  try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => apply(current())); } catch {}
  window.BotanicaTheme = Object.freeze({ current, set });
})();
