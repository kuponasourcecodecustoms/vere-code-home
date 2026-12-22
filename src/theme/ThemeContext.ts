import { createContext, useContext } from 'react';

export type Theme = 'dark' | 'light';

export interface ThemeContextValue {
  /** The visitor's chosen theme; light unless they switch. */
  preference: Theme;
  toggle: () => void;
}

export const ThemeContext = createContext<ThemeContextValue>({
  preference: 'light',
  toggle: () => {},
});

export const useTheme = () => useContext(ThemeContext);
