import { FINHITE, type FinhitePalette } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeContext';

/**
 * Returns the current Finhite palette (light or dark) based on the
 * user-selected theme mode. Every color reference in a component should
 * come from this hook (or a direct import from `constants/theme`) so
 * that palette swaps only require editing one file.
 */
export function useFinhiteTheme(): FinhitePalette {
  const { resolved } = useThemeMode();
  return FINHITE[resolved];
}
