import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

type Props = {
  title: string;
  rightSlot?: React.ReactNode;
  onBack?: () => void;
};

export function BackHeader({ title, rightSlot, onBack }: Props) {
  const theme = useFinhiteTheme();
  const router = useRouter();
  const handleBack = () => {
    if (onBack) return onBack();
    if (router.canGoBack()) router.back();
  };

  return (
    <HStack className="items-center justify-between" style={styles.container}>
      <HStack space="md" className="items-center flex-1">
        <Pressable
          onPress={handleBack}
          style={[styles.backBtn, { backgroundColor: theme.surface2 }]}
          hitSlop={8}
        >
          <ChevronLeft size={20} color={theme.ink} />
        </Pressable>
        <Heading size="lg" style={{ color: theme.ink, fontWeight: '700' }} numberOfLines={1}>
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
    alignItems: 'center',
    justifyContent: 'center',
  },
});
