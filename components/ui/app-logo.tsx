import { Image, StyleSheet, type ImageStyle, type StyleProp } from 'react-native';
import { APP_LOGO } from '@/constants/images';
import { FINHITE_LIGHT } from '@/constants/theme';

type AppLogoProps = {
  size?: number;
  style?: StyleProp<ImageStyle>;
};

export function AppLogo({ size = 64, style }: AppLogoProps) {
  return (
    <Image
      source={APP_LOGO}
      resizeMode="contain"
      fadeDuration={0}
      accessible
      accessibilityRole="image"
      accessibilityLabel="Finhite logo"
      style={[
        styles.logo,
        { width: size, height: size, borderRadius: size * 0.24 },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  logo: {
    backgroundColor: FINHITE_LIGHT.bg,
    flexShrink: 0,
  },
});
