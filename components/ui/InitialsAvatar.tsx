import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { Text } from './text';
import { FINHITE_LIGHT, WHITE } from '@/constants/theme';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

interface InitialAvatarProps {
  name: string;
  size?: number;
  textStyle?: object;
  style?: object;
  className?: string;
  defaultColor?: boolean;
}

// Palette of accent colors from the Finhite theme for auto-assigned avatars.
const AVATAR_COLORS: string[] = [
  FINHITE_LIGHT.primary,
  FINHITE_LIGHT.coral,
  FINHITE_LIGHT.gold,
  FINHITE_LIGHT.green,
  FINHITE_LIGHT.primaryDeep,
  FINHITE_LIGHT.danger,
];

const DEFAULT_SIZE = 48;

const hashName = (name: string): number => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    const char = name.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash);
};

const getInitials = (name: string): string => {
  if (!name) return '';
  const parts = name.trim().split(' ');
  const firstInitial = parts[0].charAt(0);
  if (parts.length > 1) {
    const lastInitial = parts[parts.length - 1].charAt(0);
    return `${firstInitial}${lastInitial}`.toUpperCase();
  }
  return firstInitial.toUpperCase();
};

export const InitialAvatar: React.FC<InitialAvatarProps> = ({
  name,
  size = DEFAULT_SIZE,
  textStyle = {},
  style = {},
  defaultColor = false,
}) => {
  const theme = useFinhiteTheme();
  const initials = getInitials(name);

  let backgroundColor: string = WHITE;
  if (!defaultColor) {
    const nameHash = hashName(name);
    const colorIndex = nameHash % AVATAR_COLORS.length;
    backgroundColor = AVATAR_COLORS[colorIndex];
  }

  const containerStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: backgroundColor,
  };

  const initialsTextStyle = {
    fontSize: size * 0.48,
    color: defaultColor ? theme.primary : WHITE,
    lineHeight: size * 0.48,
  };

  return (
    <View style={[styles.avatarContainer, containerStyle, style]}>
      <Text style={[styles.initialsText, initialsTextStyle, textStyle]}>
        {initials}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  avatarContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: FINHITE_LIGHT.ink,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  initialsText: {
    fontWeight: 'bold',
    textAlign: 'center',
    textAlignVertical: 'center',
  },
});
