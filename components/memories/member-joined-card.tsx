import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import { Image } from '@/components/ui/image';
import { getR2PublicUrl } from '@/utils/upload';
import { getRoleLabel, formatShortDate } from '@/utils/memory';
import { RADIUS, SHADOW_CARD } from '@/constants/theme';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import type { MemberJoinedEntry } from '@/api/memories';

interface Props {
  entry: MemberJoinedEntry;
}

export const MemberJoinedCard: React.FC<Props> = ({ entry }) => {
  const theme = useFinhiteTheme();
  const { investor } = entry;
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.surface, borderColor: theme.line, borderLeftColor: theme.primary },
      ]}
    >
      <HStack space="md" style={styles.row}>
        {investor.profileImage ? (
          <Image
            source={{ uri: getR2PublicUrl(investor.profileImage) }}
            className="rounded-full"
            style={styles.avatar}
            alt={investor.name}
          />
        ) : (
          <InitialAvatar name={investor.name} size={44} />
        )}
        <VStack style={{ flex: 1 }} space="xs">
          <Text style={[styles.title, { color: theme.ink }]}>{entry.title}</Text>
          <Text style={[styles.meta, { color: theme.muted }]}>
            {getRoleLabel(investor.role)} · {formatShortDate(entry.date)}
          </Text>
        </VStack>
        <Text style={styles.emoji}>🎉</Text>
      </HStack>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: RADIUS.card,
    padding: 14,
    borderWidth: 1,
    borderLeftWidth: 4,
    ...SHADOW_CARD,
  },
  row: { alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  title: { fontSize: 14.5, fontWeight: '700' },
  meta: { fontSize: 12 },
  emoji: { fontSize: 22 },
});
