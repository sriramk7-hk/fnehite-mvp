import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';

import storage from '@/utils/storage';
import type { ThemeMode } from '@/constants/theme';

type Mode = ThemeMode | 'system';

interface ThemeContextValue {
  mode: Mode;
  resolved: ThemeMode;
  setMode: (m: Mode) => void;
}

const STORAGE_KEY = 'finhite.themeMode';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemScheme = useRNColorScheme();
  const [mode, setModeState] = useState<Mode>('system');

  useEffect(() => {
    (async () => {
      const stored = await storage.getItem<Mode>(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark' || stored === 'system') {
        setModeState(stored);
      }
    })();
  }, []);

  const setMode = useCallback((next: Mode) => {
    setModeState(next);
    void storage.setItem(STORAGE_KEY, next);
  }, []);

  const resolved: ThemeMode =
    mode === 'system' ? ((systemScheme as ThemeMode | null) ?? 'light') : mode;

  const value = useMemo(
    () => ({ mode, resolved, setMode }),
    [mode, resolved, setMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useThemeMode = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemeMode must be used within a ThemeProvider');
  }
  return ctx;
};
