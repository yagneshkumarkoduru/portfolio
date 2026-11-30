import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";
const KEY = "theme";
const query = "(prefers-color-scheme: dark)";

function systemTheme(): Theme {
  return window.matchMedia(query).matches ? "dark" : "light";
}

function storedTheme(): Theme | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

function syncMeta(theme: Theme) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0e0f0d" : "#f4f2ec");
}

/** Effective theme: a saved choice wins, otherwise the system preference. */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => storedTheme() ?? systemTheme());

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => {
      if (!storedTheme()) setThemeState(systemTheme());
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    syncMeta(theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* ignore: the choice lasts for this visit only */
      }
      window.dispatchEvent(new Event("themechange"));
      return next;
    });
  }, []);

  return { theme, toggle };
}
