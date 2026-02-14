import React, { useState } from 'react';
import { StyleSheet, type TextInputProps } from 'react-native';

import { Input, InputField } from '@/components/ui/input';
import { useThemeColor } from '@/hooks/use-theme-color';
import { THEME_COLORS, borderColor } from '@/constants/theme';

export type ThemedInputSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

export type ThemedInputProps = TextInputProps & {
  lightColor?: string;
  darkColor?: string;
  themed?: boolean;
  className?: string;
  size?: ThemedInputSize;
  variant?: 'outline' | 'underlined' | 'rounded';
};

// map our size scale to the UI Input's supported size for the root wrapper
const ROOT_SIZE_MAP: Record<ThemedInputSize, 'sm' | 'md' | 'lg' | 'xl'> = {
  xs: 'sm',
  sm: 'md',
  md: 'md',
  lg: 'lg',
  xl: 'xl',
  xxl: 'xl',
};

const FIELD_CLASS_MAP: Record<ThemedInputSize, string> = {
  xs: 'rounded px-2 py-1 text-xs',
  sm: 'rounded px-2 py-1.5 text-sm',
  md: 'rounded px-3 py-2 text-base',
  lg: 'rounded px-3 py-2.5 text-lg',
  xl: 'rounded px-4 py-3 text-xl',
  xxl: 'rounded px-4 py-3 text-2xl',
};

export function ThemedInput({
  style,
  lightColor,
  darkColor,
  themed = false,
  className = '',
  size = 'md',
  variant = 'outline',
  onFocus,
  onBlur,
  ...rest
}: ThemedInputProps) {
  const [focused, setFocused] = useState(false);

  const color = themed
    ? THEME_COLORS['500']
    : useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  const handleFocus = (e: any) => {
    setFocused(true);
    onFocus && onFocus(e);
  };

  const handleBlur = (e: any) => {
    setFocused(false);
    onBlur && onBlur(e);
  };

  const rootSize = ROOT_SIZE_MAP[size] || 'md';

  // when focused we set a borderColor on the root Input to the theme color
  // cast style to any to avoid TextStyle/ViewStyle typing conflicts when callers pass text styles
  const rootStyle = [{ borderColor: focused ? color : borderColor }, style as any];

  const fieldClass = FIELD_CLASS_MAP[size] || FIELD_CLASS_MAP.md;

  return (
    <Input variant={variant} size={rootSize} className={className} style={rootStyle}>
      <InputField
        {...(rest as any)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={`${fieldClass} dark:text-white`}
        placeholderTextColor={(rest as any).placeholderTextColor ?? '#9CA3AF'}
      />
    </Input>
  );
}

const styles = StyleSheet.create({});

