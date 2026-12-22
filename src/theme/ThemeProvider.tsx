import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ThemeContext, type Theme } from './ThemeContext';

const STORAGE_KEY = 'verecode-theme';
const BROWSER_BAR_COLOUR: Record<Theme, string> = { dark: '#0c2a25', light: '#eef3ec' };

function readStoredTheme(): Theme {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

/**
 * Applies the theme as a data-theme attribute on <html>; colours live in global.css.
 * Light is the default; the visitor's choice is remembered in localStorage.
 */
export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<Theme>(readStoredTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = preference;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BROWSER_BAR_COLOUR[preference]);
  }, [preference]);

  const toggle = useCallback(() => {
    const next: Theme = preference === 'light' ? 'dark' : 'light';
    setPreference(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable (private mode, blocked): the choice just lasts for this visit.
    }
  }, [preference]);

  const value = useMemo(() => ({ preference, toggle }), [preference, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
