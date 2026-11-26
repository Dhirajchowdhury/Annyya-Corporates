'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ThemeMode } from '@annya/shared';
import { DEFAULT_THEME, THEME_ATTRIBUTE, THEME_STORAGE_KEY } from '@/config/theme';
import {
  isValidThemePreference,
  resolveActiveTheme,
  type ThemePreference,
} from '@/lib/theme';

interface ThemeContextValue {
  theme: ThemeMode;
  preference: ThemePreference;
  mounted: boolean;
  setTheme: (next: ThemePreference) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyThemeToDocument(theme: ThemeMode): void {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.setAttribute(THEME_ATTRIBUTE, theme);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<ThemePreference>(DEFAULT_THEME);
  const [theme, setActiveTheme] = useState<ThemeMode>(DEFAULT_THEME);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      saved = null;
    }

    const initialPreference: ThemePreference = isValidThemePreference(saved)
      ? saved
      : 'system';
    const resolved = resolveActiveTheme({
      savedPreference: saved,
      systemPrefersDark: mediaQuery.matches,
    });

    setPreference(initialPreference);
    setActiveTheme(resolved);
    applyThemeToDocument(resolved);
    setMounted(true);

    const handleSystemChange = (event: MediaQueryListEvent) => {
      let currentSaved: string | null = null;
      try {
        currentSaved = window.localStorage.getItem(THEME_STORAGE_KEY);
      } catch {
        currentSaved = null;
      }
      if (currentSaved !== 'light' && currentSaved !== 'dark') {
        const nextTheme = resolveActiveTheme({
          savedPreference: currentSaved,
          systemPrefersDark: event.matches,
        });
        setActiveTheme(nextTheme);
        applyThemeToDocument(nextTheme);
      }
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, []);

  const setTheme = useCallback((next: ThemePreference) => {
    const systemPrefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    const resolved = resolveActiveTheme({
      savedPreference: next,
      systemPrefersDark,
    });

    setPreference(next);
    setActiveTheme(resolved);
    applyThemeToDocument(resolved);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted browsing contexts.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setActiveTheme((current) => {
      const next: ThemeMode = current === 'dark' ? 'light' : 'dark';
      setPreference(next);
      applyThemeToDocument(next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage failures in restricted browsing contexts.
      }
      return next;
    });
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      preference,
      mounted,
      setTheme,
      toggleTheme,
    }),
    [theme, preference, mounted, setTheme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeContext(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemeContext must be used inside ThemeProvider.');
  }
  return ctx;
}
