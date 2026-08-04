import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';

type Props = {
  icon?: React.ReactNode;
  label: string;
  subtitle?: string;
  onPress?: () => void;
  rightSlot?: React.ReactNode;
  showChevron?: boolean;
  labelClassName?: string;
  divider?: boolean;
};

export function ListRow({
  icon,
  label,
  subtitle,
  onPress,
  rightSlot,
  showChevron = true,
  labelClassName = '',
  divider = false,
}: Props) {
  const theme = useFinhiteTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      android_ripple={onPress ? { color: theme.surface2 } : undefined}
      style={[
        styles.row,
        { backgroundColor: theme.surface },
        divider ? { borderTopWidth: 1, borderTopColor: theme.line } : null,
      ]}
    >
      {icon ? <View style={styles.iconSlot}>{icon}</View> : null}
      <View style={styles.textCol}>
        <Text className={`text-base font-semibold ${labelClassName}`} style={{ color: theme.ink }}>
          {label}
        </Text>
        {subtitle ? (
          <Text className="text-xs mt-0.5" style={{ color: theme.muted }}>{subtitle}</Text>
        ) : null}
      </View>
      <View style={styles.rightSlot}>
        {rightSlot
          ? rightSlot
          : showChevron && onPress
          ? <ChevronRight size={20} color={theme.muted} />
          : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  iconSlot: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textCol: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  rightSlot: {
    marginLeft: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
