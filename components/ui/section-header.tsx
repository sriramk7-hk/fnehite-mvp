import React from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { Text } from 'react-native';
import { HStack } from '@/components/ui/hstack';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  actionIcon?: string;
  onAction?: () => void;
};

/**
 * Reusable section header row with an optional action button.
 * Used in memory timeline, goals, and other list-style screens.
 */
export function SectionHeader({ title, actionLabel, actionIcon = '+', onAction }: SectionHeaderProps) {
  return (
    <HStack style={styles.headerRow}>
      <Text style={styles.header}>{title}</Text>
      {actionLabel && onAction && (
        <Pressable style={styles.actionBtn} onPress={onAction}>
          <HStack space="sm" style={styles.actionBtnInner}>
            <Text style={styles.actionBtnIcon}>{actionIcon}</Text>
            <Text style={styles.actionBtnText}>{actionLabel}</Text>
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
    color: '#0f172a',
  },
  actionBtn: {
    backgroundColor: '#eff6ff',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },
  actionBtnInner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionBtnIcon: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  actionBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1d4ed8',
  },
});
