/**
 * FINHITE Design Tokens
 *
 * Single source of truth for every color, radius, spacing, shadow and font
 * used across the app. Any color change should happen in this file only.
 *
 * Palette maps directly to the Finhite MVP design system.
 */

import { Platform } from 'react-native';

/* ------------------------------------------------------------------ */
/*  PALETTE                                                            */
/* ------------------------------------------------------------------ */

export const FINHITE_LIGHT = {
  bg:          '#FAF6EF',
  surface:     '#FFFFFF',
  surface2:    '#F4EFE5',

  ink:         '#231F3D',
  ink2:        '#4A4663',
  muted:       '#7A7591',
  line:        '#EBE3D4',

  primary:     '#40309B',
  primaryDeep: '#2E2172',
  primarySoft: '#EDE9FB',
  onPrimary:   '#FFFFFF',

  coral:       '#EF7A57',
  coralSoft:   '#FCEAE2',
  gold:        '#C89A3D',
  goldSoft:    '#F7ECD3',
  green:       '#1E9C6A',
  greenSoft:   '#DFF3E8',
  danger:      '#D64550',
  dangerSoft:  '#FBE7E8',

  scrim:       'rgba(35,31,61,0.5)',
} as const;

export const FINHITE_DARK = {
  bg:          '#151226',
  surface:     '#1F1B36',
  surface2:    '#282344',

  ink:         '#F3F0FB',
  ink2:        '#C9C4E0',
  muted:       '#9B95B8',
  line:        '#332D55',

  primary:     '#9C8BF5',
  primaryDeep: '#B4A6FF',
  primarySoft: '#2B2452',
  onPrimary:   '#191331',

  coral:       '#F6906C',
  coralSoft:   '#3A2537',
  gold:        '#E4BC69',
  goldSoft:    '#37304A',
  green:       '#4BC68E',
  greenSoft:   '#1E3A38',
  danger:      '#F0707A',
  dangerSoft:  '#3C2338',

  scrim:       'rgba(0,0,0,0.6)',
} as const;

export type FinhitePalette = { [K in keyof typeof FINHITE_LIGHT]: string };
export type ThemeMode = 'light' | 'dark';

export const FINHITE: Record<ThemeMode, FinhitePalette> = {
  light: FINHITE_LIGHT,
  dark:  FINHITE_DARK,
};

/* ------------------------------------------------------------------ */
/*  RADII / SPACING / SHADOWS                                          */
/* ------------------------------------------------------------------ */

export const RADIUS = {
  card:  20,
  input: 14,
  pill:  999,
  sheet: 28,
  sm:    8,
  md:    12,
  lg:    16,
} as const;

export const SPACING = {
  s1:  4,
  s2:  8,
  s3:  12,
  s4:  16,
  s5:  20,
  s6:  24,
  s8:  32,
  s10: 40,
} as const;

export const SHADOW_CARD = {
  shadowColor:   '#231F3D',
  shadowOpacity: 0.08,
  shadowRadius:  28,
  shadowOffset:  { width: 0, height: 8 },
  elevation:     3,
} as const;

export const SHADOW_FLOAT = {
  shadowColor:   '#231F3D',
  shadowOpacity: 0.16,
  shadowRadius:  44,
  shadowOffset:  { width: 0, height: 16 },
  elevation:     8,
} as const;

/* ------------------------------------------------------------------ */
/*  MISC CONSTANTS                                                     */
/* ------------------------------------------------------------------ */

export const WHITE = '#FFFFFF';
export const BLACK = '#000000';

/* ------------------------------------------------------------------ */
/*  EXPO / REACT NAVIGATION COMPAT                                     */
/* ------------------------------------------------------------------ */
/*  Used by useThemeColor and Expo defaults.                           */
/* ------------------------------------------------------------------ */

export const Colors = {
  light: {
    text:              FINHITE_LIGHT.ink,
    background:        FINHITE_LIGHT.bg,
    tint:              FINHITE_LIGHT.primary,
    icon:              FINHITE_LIGHT.muted,
    tabIconDefault:    FINHITE_LIGHT.muted,
    tabIconSelected:   FINHITE_LIGHT.primary,
  },
  dark: {
    text:              FINHITE_DARK.ink,
    background:        FINHITE_DARK.bg,
    tint:              FINHITE_DARK.primary,
    icon:              FINHITE_DARK.muted,
    tabIconDefault:    FINHITE_DARK.muted,
    tabIconSelected:   FINHITE_DARK.primary,
  },
};

/* ------------------------------------------------------------------ */
/*  FONTS                                                              */
/* ------------------------------------------------------------------ */

export const Fonts = Platform.select({
  ios: {
    sans:    'system-ui',
    serif:   'ui-serif',
    rounded: 'ui-rounded',
    mono:    'ui-monospace',
  },
  default: {
    sans:    'normal',
    serif:   'serif',
    rounded: 'normal',
    mono:    'monospace',
  },
  web: {
    sans:    "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif:   "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono:    "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

/* ------------------------------------------------------------------ */
/*  LEGACY COMPAT — re-exports so old imports keep resolving during   */
/*  the migration. Prefer FINHITE / useFinhiteTheme() in new code.    */
/* ------------------------------------------------------------------ */

/** @deprecated use FINHITE_LIGHT.primary / useFinhiteTheme().primary */
export const ACCENT_COLORS = {
  finhite_blue:       FINHITE_LIGHT.primary,
  finhite_blue_light: FINHITE_LIGHT.primarySoft,
  finhite_green:      FINHITE_LIGHT.green,
  finhite_red:        FINHITE_LIGHT.danger,
};

/** @deprecated use useFinhiteTheme().primary/primarySoft */
export const THEME_COLORS = {
  50:  FINHITE_LIGHT.primarySoft,
  300: FINHITE_LIGHT.primary,
  500: FINHITE_LIGHT.primary,
} as const;

/** @deprecated use useFinhiteTheme().primary/primarySoft */
export const THEME_COLORS_2 = {
  a: FINHITE_LIGHT.primary,
  b: FINHITE_LIGHT.primarySoft,
};

/** @deprecated use useFinhiteTheme().ink */
export const PILL_DARK_TEAL = FINHITE_LIGHT.ink;
/** @deprecated use useFinhiteTheme().primary */
export const PILL_ACTIVE_TEAL = FINHITE_LIGHT.primary;
/** @deprecated use useFinhiteTheme().primary */
export const THEME_TITLE_COLOR = FINHITE_LIGHT.primary;
/** @deprecated use solid colors from useFinhiteTheme() */
export const ACCENT_GRADIENT = {
  colors: [FINHITE_LIGHT.primary, FINHITE_LIGHT.primaryDeep] as string[],
  start: FINHITE_LIGHT.primary,
  end: FINHITE_LIGHT.primaryDeep,
};

/** @deprecated */
export const borderColor = FINHITE_LIGHT.line;
/** @deprecated */
export const backgroundActiveColorTouchableOpacity = FINHITE_LIGHT.primarySoft;
/** @deprecated */
export const backgroundDefaultColorTouchableOpacity = FINHITE_LIGHT.surface2;
