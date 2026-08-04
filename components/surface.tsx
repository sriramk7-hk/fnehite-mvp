import React from 'react';
import { View, StyleSheet, Platform, type ViewStyle } from 'react-native';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

interface ElevatedWrapperProps {
  children: React.ReactNode;
  elevation?: number;
  shadowSpread?: number;
  shadowColor?: string;
  style?: ViewStyle;
}

const ElevatedWrapper: React.FC<ElevatedWrapperProps> = ({
  children,
  elevation = 5,
  shadowSpread = 1,
  shadowColor,
  style,
}) => {
  const theme = useFinhiteTheme();
  const resolvedShadowColor = shadowColor ?? theme.ink;

  const shadowStyles: ViewStyle = Platform.select({
    ios: {
      shadowColor: resolvedShadowColor,
      shadowOffset: { width: 0, height: elevation * 0.5 },
      shadowOpacity: 0.1 * elevation,
      shadowRadius: elevation * shadowSpread * 0.7,
    },
    android: {
      elevation: elevation,
    },
    default: {},
  })!;

  return (
    <View style={[styles.container, { backgroundColor: theme.surface }, shadowStyles, style]}>
      {children}
    </View>
  );
};

export default ElevatedWrapper;

const styles = StyleSheet.create({
  container: {
    margin: 10,
    borderRadius: 8,
  },
});
