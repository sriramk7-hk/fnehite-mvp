/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { Colors } from '@/constants/theme';
import { useThemeMode } from '@/context/ThemeContext';

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof Colors.light & keyof typeof Colors.dark
) {
  const { resolved } = useThemeMode();
  const colorFromProps = props[resolved];

  if (colorFromProps) {
    return colorFromProps;
  } else {
    return Colors[resolved][colorName];
  }
}
