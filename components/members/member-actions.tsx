import React, { useRef } from 'react';
import { StyleSheet, Pressable, Platform, Animated } from 'react-native';
import { BlurView } from 'expo-blur';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Center } from '@/components/ui/center';
import { Gift, Plus, Image as ImageIcon, Goal } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import constants from '@/constants/constants'

const ACTIONS = [
  { key: constants.MEMBER_ACTIONS.ACTION_A, label: 'Add Investment', icon: Plus },
  { key: constants.MEMBER_ACTIONS.ACTION_D, label: 'Add Goals', icon: Goal },
  { key: constants.MEMBER_ACTIONS.ACTION_B, label: 'Gift Funds to member', icon: Gift },
  { key: constants.MEMBER_ACTIONS.ACTION_C, label: 'Add Memories', icon: ImageIcon },
] as const;

export default function MemberActions({ onAction }: { onAction?: (key: string) => void }) {
  return (
    <HStack space="xs" className="w-full px-2" style={{ justifyContent: 'space-between' }}>
      {ACTIONS.map((action) => (
        <AnimatedActionButton 
          key={action.key} 
          action={action} 
          onPress={() => onAction?.(action.key)} 
        />
      ))}
    </HStack>
  );
}

// Internal component to manage individual button animation state
function AnimatedActionButton({ action, onPress }: { action: typeof ACTIONS[number], onPress: () => void }) {
  const scaleValue = useRef(new Animated.Value(1)).current;
  const Icon = action.icon;

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.92,
      useNativeDriver: true,
      speed: 20,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
      friction: 4,
      tension: 40,
    }).start();
  };

  return (
    <VStack space="md" style={{ flex: 1, alignItems: 'center' }}>
      <Animated.View style={[{ width: '100%', transform: [{ scale: scaleValue }] }]}>
        <Pressable
          style={styles.button}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={onPress}
        >
          <BlurView intensity={110} tint="light" style={StyleSheet.absoluteFill}>
            <Center className="h-full">
              <Icon size={30} color="#000" />
            </Center>
          </BlurView>
        </Pressable>
      </Animated.View>
      
      <Text numberOfLines={2} className="text-center text-md font-semibold leading-tight px-1">
        {action.label}
      </Text>
    </VStack>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.05)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
      },
    }),
  },
});