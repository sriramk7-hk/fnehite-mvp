import React from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Pressable } from '@/components/ui/pressable';
import { Ionicons } from '@expo/vector-icons';
import { THEME_COLORS } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext'; // Just keeping it generic

interface AddInvestmentTabButtonProps {
  onPress: () => void;
  accessibilityState?: any;
}

export const AddInvestmentTabButton = ({ onPress }: AddInvestmentTabButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      className="top-[5px] justify-center items-center"
      style={styles.shadow}
    >
      <View
        className="w-16 h-16 rounded-full items-center justify-center border-4 border-background-0"
        style={{ backgroundColor: THEME_COLORS[500] }}
      >
        <Ionicons name="add" size={32} color="#FFFFFF" />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#06b6d4',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
});
