import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

interface ProgressBarProps {
  percent: number;
  width?: number | 'fluid';
  height?: number;
  backgroundColor?: string;
  fillColor?: string;
  style?: ViewStyle;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  percent,
  width = 120,
  height = 7,
  backgroundColor,
  fillColor,
  style,
}) => {
  const theme = useFinhiteTheme();
  const bg = backgroundColor ?? theme.surface2;
  const fill = fillColor ?? theme.primary;
  const widthStyle: ViewStyle = width === 'fluid' ? { alignSelf: 'stretch' } : { width };
  return (
    <View style={[styles.bg, widthStyle, { height, backgroundColor: bg }, style]}>
      <View
        style={[
          styles.fill,
          { width: `${Math.min(100, Math.max(0, percent))}%`, height, backgroundColor: fill },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  bg: {
    borderRadius: 5,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 5,
  },
});
