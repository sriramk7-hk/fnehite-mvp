import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { Copy, ChevronRight, Pencil } from 'lucide-react-native';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { useMessage } from '@/context/MessageContext';

type Props = {
  label: string;
  value?: string | null;
  copyable?: boolean;
  onPress?: () => void;
  rightAction?: 'copy' | 'chevron' | 'pencil' | 'none';
  valueClassName?: string;
  first?: boolean;
};

export function CopyField({
  label,
  value,
  copyable = false,
  onPress,
  rightAction,
  valueClassName = '',
  first = false,
}: Props) {
  const { showMessage } = useMessage();
  const displayValue = value ?? '—';
  const action: Props['rightAction'] = rightAction ?? (copyable ? 'copy' : 'none');

  const handleCopy = () => {
    showMessage({ type: 'success', message: `${label} copied` });
  };

  const handlePress = () => {
    if (action === 'copy') return handleCopy();
    onPress?.();
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={action === 'none' && !onPress}
      style={[styles.row, first && styles.firstRow]}
    >
      <VStack className="flex-1">
        <Text className="text-sm font-semibold text-slate-800">{label}</Text>
        <Text className={`text-sm text-slate-500 mt-1 ${valueClassName}`}>{displayValue}</Text>
      </VStack>
      <View style={styles.iconSlot}>
        {action === 'copy' ? <Copy size={16} color="#94a3b8" /> : null}
        {action === 'chevron' ? <ChevronRight size={18} color="#94a3b8" /> : null}
        {action === 'pencil' ? <Pencil size={16} color="#94a3b8" /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  firstRow: {
    borderTopWidth: 0,
  },
  iconSlot: {
    marginLeft: 12,
  },
});
