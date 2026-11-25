export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "gm-portfolio-theme";

export function useTheme() {
  const theme = useState<ThemeMode>("portfolio-theme", () => "dark");

  const applyTheme = (mode: ThemeMode) => {
    if (!import.meta.client) return;
    const root = document.documentElement;
    root.setAttribute("data-theme", mode);
    root.classList.toggle("dark", mode === "dark");
    root.classList.toggle("light", mode === "light");
  };

  const initTheme = () => {
    if (!import.meta.client) return;
    const stored = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    if (stored === "light" || stored === "dark") {
      theme.value = stored;
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      theme.value = prefersDark ? "dark" : "light";
    }
    applyTheme(theme.value);
  };

  const toggleTheme = () => {
    const next: ThemeMode = theme.value === "dark" ? "light" : "dark";
    theme.value = next;
    applyTheme(next);
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, next);
    }
  };

  return {
    theme,
    initTheme,
    toggleTheme,
  };
}
