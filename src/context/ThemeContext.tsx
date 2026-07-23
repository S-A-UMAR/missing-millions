import React, { createContext, useContext, useMemo } from 'react';
import { useGameStore } from '../store/useGameStore';
import { getTheme, AppTheme, ThemeMode } from '../styles/theme';

interface ThemeContextValue {
  appTheme: AppTheme;
  isDark: boolean;
  mode: ThemeMode;
}

const ThemeContext = createContext<ThemeContextValue>({
  appTheme: getTheme('light'),
  isDark: false,
  mode: 'light',
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const themeMode = useGameStore((s) => s.gameSettings.themeMode) ?? 'light';

  const value = useMemo<ThemeContextValue>(() => {
    const appTheme = getTheme(themeMode);
    return {
      appTheme,
      isDark: themeMode === 'dark',
      mode: themeMode,
    };
  }, [themeMode]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => useContext(ThemeContext);
