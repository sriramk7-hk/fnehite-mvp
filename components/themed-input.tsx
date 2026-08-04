import React, { useState } from 'react';
import { StyleSheet, type TextInputProps } from 'react-native';

import { Input, InputField } from '@/components/ui/input';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

export type ThemedInputSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl';

export type ThemedInputProps = TextInputProps & {
  lightColor?: string;
  darkColor?: string;
  themed?: boolean;
  className?: string;
  size?: ThemedInputSize;
  variant?: 'outline' | 'underlined' | 'rounded';
};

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
  const theme = useFinhiteTheme();

  const defaultColor = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const color = themed ? theme.primary : defaultColor;

  const handleFocus = (e: any) => {
    setFocused(true);
    onFocus && onFocus(e);
  };

  const handleBlur = (e: any) => {
    setFocused(false);
    onBlur && onBlur(e);
  };

  const rootSize = ROOT_SIZE_MAP[size] || 'md';

  const rootStyle = [{ borderColor: focused ? color : theme.line }, style as any];

  const fieldClass = FIELD_CLASS_MAP[size] || FIELD_CLASS_MAP.md;

  return (
    <Input variant={variant} size={rootSize} className={className} style={rootStyle}>
      <InputField
        {...(rest as any)}
        onFocus={handleFocus}
        onBlur={handleBlur}
        className={fieldClass}
        placeholderTextColor={(rest as any).placeholderTextColor ?? theme.muted}
        style={{ color: theme.ink }}
      />
    </Input>
  );
}

const styles = StyleSheet.create({});
