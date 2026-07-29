/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

export const THEME_COLORS = {
  50: "#e0f7fa",
  300: "#67e8f9",
  500: "#06b6d4",
}

export const THEME_COLORS_2 = {
  a: "#17C3B2",
  b: "#E6FCF7"
}

export const PILL_DARK_TEAL = "#0d3b3f"
export const PILL_ACTIVE_TEAL = "#12a3ad"

export const THEME_TITLE_COLOR = "#48cae4"
export const WHITE = "#ffffff"

// App-specific accent colors
export const ACCENT_COLORS = {
  finhite_blue: '#1f8fff',
  finhite_blue_light: '#E5F2FF',
  finhite_green: '#4ade80',
  finhite_red: '#EF4444'
}

// gradient pairing for accents (used by BackgroundGradient component)
// Soft pastel gradient for subtle background accents
export const ACCENT_GRADIENT = {
  // a gentle pastel trio: very light blue -> pale pink -> mint
  colors: ['#C1E1C1', '#AEC6CF', '#FFB347'],
  // keep start/end for backward compatibility
  start: '#eef6ff',
  end: '#f0fff4',
}

const tintColorLight = THEME_COLORS[500];
const tintColorDark = THEME_COLORS[300];

const borderColor = "#bae6fd"
const backgroundActiveColorTouchableOpacity = "#e0f2fe"
const backgroundDefaultColorTouchableOpacity = "#f8fafc"

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
  },
};

export { borderColor, backgroundActiveColorTouchableOpacity, backgroundDefaultColorTouchableOpacity };

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
