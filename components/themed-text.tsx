import { StyleSheet, Text, type TextProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  themed?: boolean;
  className?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link' | 'small' | 'subtitleThin';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  themed,
  className = '',
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const theme = useFinhiteTheme();
  const themedColor = themed ? theme.primary : undefined;
  const defaultColor = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const color = themedColor ?? defaultColor;

  return (
    <Text
      className={`${className}`}
      style={[
        { color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'subtitleThin' ? styles.subtitleThin : undefined,
        type === 'link' ? [styles.link, { color: theme.primary }] : undefined,
        type === 'small' ? styles.small : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  small: {
    fontSize: 14,
    lineHeight: 24,
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 36,
  },
  subtitleThin: {
    fontSize: 18,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  link: {
    lineHeight: 30,
    fontSize: 16,
  },
});
