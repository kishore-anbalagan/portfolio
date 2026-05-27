import { useEffect, useState } from 'react';
import { APP_CONSTANTS } from '../config/app.constants';

/**
 * Custom hook for managing theme (light/dark mode)
 */
export const useThemeMode = () => {
  const [isDark, setIsDark] = useState(() => {
    // Check localStorage first
    const saved = localStorage.getItem(APP_CONSTANTS.THEME.STORAGE_KEY);
    if (saved) {
      return saved === APP_CONSTANTS.THEME.DARK;
    }

    // Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    // Update localStorage
    localStorage.setItem(
      APP_CONSTANTS.THEME.STORAGE_KEY,
      isDark ? APP_CONSTANTS.THEME.DARK : APP_CONSTANTS.THEME.LIGHT
    );

    // Update document class
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  return { isDark, toggleTheme };
};
