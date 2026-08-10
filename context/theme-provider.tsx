"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Theme = "dark" | "light";
export type Variant = "modern" | "minimal";

const MODE_KEY = "nexus:theme";
const VARIANT_KEY = "nexus:theme-variant";

interface ThemeValue {
  theme: Theme;
  variant: Variant;
  setTheme: (t: Theme) => void;
  setVariant: (v: Variant) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const saved = window.localStorage.getItem(MODE_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function getInitialVariant(): Variant {
  if (typeof window === "undefined") return "modern";
  const saved = window.localStorage.getItem(VARIANT_KEY);
  return saved === "minimal" ? "minimal" : "modern";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [variant, setVariantState] = useState<Variant>("modern");

  useEffect(() => {
    setThemeState(getInitialTheme());
    setVariantState(getInitialVariant());
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    root.dataset.theme = variant;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("light", theme === "light");
    root.style.colorScheme = theme;
    window.localStorage.setItem(MODE_KEY, theme);
    window.localStorage.setItem(VARIANT_KEY, variant);
  }, [theme, variant]);

  const setTheme = useCallback((t: Theme) => setThemeState(t), []);
  const setVariant = useCallback((v: Variant) => setVariantState(v), []);
  const toggleTheme = useCallback(
    () => setThemeState((p) => (p === "dark" ? "light" : "dark")),
    []
  );

  return (
    <ThemeContext.Provider value={{ theme, variant, setTheme, setVariant, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
