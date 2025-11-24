import React from 'react';
import { View, StyleSheet, Platform } from 'react-native'; // Import Platform
import { Text } from './text';
import { THEME_COLORS, WHITE } from '@/constants/theme';

interface InitialAvatarProps {
  name: string;
  size?: number;
  textStyle?: object;
  style?: object;
  className?: string;
  defaultColor?: boolean;
}

const AVATAR_COLORS: string[] = [
  '#007AFF', // Blue
  '#34C759', // Green
  '#FF9500', // Orange
  '#FF3B30', // Red
  '#5856D6', // Indigo
  '#AF52DE', // Purple
  '#5AD2F5', // Cyan
  '#FF2D55', // Dark Pink
];
const DEFAULT_SIZE = 48;
const TEXT_COLOR = '#FFFFFF';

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

export const InitialAvatar: React.FC<InitialAvatarProps> = ({ name, size = DEFAULT_SIZE, textStyle = {}, style = {}, defaultColor = false}) => {
  const initials = getInitials(name);
  
  let backgroundColor = WHITE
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
    color: defaultColor ? THEME_COLORS["500"] : TEXT_COLOR,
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
        shadowColor: '#000',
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