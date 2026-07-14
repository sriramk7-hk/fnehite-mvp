import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';

type Props = {
  title: string;
  rightSlot?: React.ReactNode;
  onBack?: () => void;
};

export function BackHeader({ title, rightSlot, onBack }: Props) {
  const router = useRouter();
  const handleBack = () => {
    if (onBack) return onBack();
    if (router.canGoBack()) router.back();
  };

  return (
    <HStack className="items-center justify-between" style={styles.container}>
      <HStack space="md" className="items-center flex-1">
        <Pressable onPress={handleBack} style={styles.backBtn} hitSlop={8}>
          <ChevronLeft size={20} color="#0f172a" />
        </Pressable>
        <Heading size="lg" style={styles.title} numberOfLines={1}>
          {title}
        </Heading>
      </HStack>
      {rightSlot ? <View>{rightSlot}</View> : null}
    </HStack>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#0f172a',
    fontWeight: '700',
  },
});
