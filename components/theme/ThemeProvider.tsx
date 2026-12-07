"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type ThemePreference = "system" | "light" | "dark";
type ResolvedTheme = "light" | "dark";

interface ThemeContextValue {
  resolvedTheme: ResolvedTheme;
  toggleTheme: () => void;
}

const storageKey = "portfolio-theme";
const preferenceEvent = "portfolio-theme-change";
const systemColorScheme = "(prefers-color-scheme: dark)";
const ThemeContext = createContext<ThemeContextValue | null>(null);
let inMemoryPreference: ThemePreference | null = null;

function isThemePreference(value: string | null): value is Exclude<ThemePreference, "system"> {
  return value === "light" || value === "dark";
}

function getPreferenceSnapshot(): ThemePreference {
  if (inMemoryPreference) {
    return inMemoryPreference;
  }

  try {
    const savedPreference = window.localStorage.getItem(storageKey);
    return isThemePreference(savedPreference) ? savedPreference : "system";
  } catch (error) {
    console.error("Could not read the saved theme preference.", error);
    return "system";
  }
}

function getServerPreferenceSnapshot(): ThemePreference {
  return "system";
}

function subscribeToPreference(listener: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) {
      inMemoryPreference = null;
      listener();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(preferenceEvent, listener);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(preferenceEvent, listener);
  };
}

function getSystemThemeSnapshot(): ResolvedTheme {
  return window.matchMedia(systemColorScheme).matches ? "dark" : "light";
}

function getServerSystemThemeSnapshot(): ResolvedTheme {
  return "light";
}

function subscribeToSystemTheme(listener: () => void) {
  const mediaQuery = window.matchMedia(systemColorScheme);
  mediaQuery.addEventListener("change", listener);
  return () => mediaQuery.removeEventListener("change", listener);
}

function savePreference(preference: Exclude<ThemePreference, "system">) {
  try {
    window.localStorage.setItem(storageKey, preference);
    inMemoryPreference = null;
  } catch (error) {
    console.error("Could not persist the theme preference.", error);
    inMemoryPreference = preference;
  }
  window.dispatchEvent(new Event(preferenceEvent));
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const preference = useSyncExternalStore(
    subscribeToPreference,
    getPreferenceSnapshot,
    getServerPreferenceSnapshot,
  );
  const systemTheme = useSyncExternalStore(
    subscribeToSystemTheme,
    getSystemThemeSnapshot,
    getServerSystemThemeSnapshot,
  );
  const resolvedTheme = preference === "system" ? systemTheme : preference;

  useEffect(() => {
    const actualTheme =
      getPreferenceSnapshot() === "system"
        ? getSystemThemeSnapshot()
        : getPreferenceSnapshot();
    document.documentElement.dataset.theme = actualTheme;
  }, [preference, systemTheme]);

  const toggleTheme = useCallback(() => {
    const activeTheme =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    savePreference(activeTheme === "dark" ? "light" : "dark");
  }, []);

  const value = useMemo(
    () => ({ resolvedTheme, toggleTheme }),
    [resolvedTheme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider.");
  }
  return context;
}
