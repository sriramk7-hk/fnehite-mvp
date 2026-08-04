import React from 'react';
import { StyleSheet, Pressable, Text } from 'react-native';
import { HStack } from '@/components/ui/hstack';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  actionIcon?: string;
  onAction?: () => void;
};

export function SectionHeader({ title, actionLabel, actionIcon = '+', onAction }: SectionHeaderProps) {
  const theme = useFinhiteTheme();

  return (
    <HStack style={styles.headerRow}>
      <Text style={[styles.header, { color: theme.ink }]}>{title}</Text>
      {actionLabel && onAction && (
        <Pressable
          style={[styles.actionBtn, { backgroundColor: theme.primarySoft, borderColor: theme.line }]}
          onPress={onAction}
        >
          <HStack space="sm" style={styles.actionBtnInner}>
            <Text style={[styles.actionBtnIcon, { color: theme.primary }]}>{actionIcon}</Text>
            <Text style={[styles.actionBtnText, { color: theme.primary }]}>{actionLabel}</Text>
          </HStack>
        </Pressable>
      )}
    </HStack>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  header: {
    fontWeight: 'bold',
    fontSize: 17,
  },
  actionBtn: {
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
  },
  actionBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionBtnIcon: {
    fontSize: 18,
    fontWeight: '700',
  },
  actionBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
