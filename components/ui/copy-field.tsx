import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { Copy, ChevronRight, Pencil } from 'lucide-react-native';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { useMessage } from '@/context/MessageContext';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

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
  const theme = useFinhiteTheme();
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

  const iconColor = theme.muted;

  return (
    <Pressable
      onPress={handlePress}
      disabled={action === 'none' && !onPress}
      style={[styles.row, !first && { borderTopWidth: 1, borderTopColor: theme.line }]}
    >
      <VStack className="flex-1">
        <Text className="text-sm font-semibold" style={{ color: theme.ink }}>{label}</Text>
        <Text className={`text-sm mt-1 ${valueClassName}`} style={{ color: theme.muted }}>{displayValue}</Text>
      </VStack>
      <View style={styles.iconSlot}>
        {action === 'copy' ? <Copy size={16} color={iconColor} /> : null}
        {action === 'chevron' ? <ChevronRight size={18} color={iconColor} /> : null}
        {action === 'pencil' ? <Pencil size={16} color={iconColor} /> : null}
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
  },
  iconSlot: {
    marginLeft: 12,
  },
});
