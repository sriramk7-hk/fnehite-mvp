import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import { Image } from '@/components/ui/image';
import { getR2PublicUrl } from '@/utils/upload';
import { getRoleLabel, formatShortDate } from '@/utils/memory';
import type { MemberJoinedEntry } from '@/api/memories';

interface Props {
  entry: MemberJoinedEntry;
}

export const MemberJoinedCard: React.FC<Props> = ({ entry }) => {
  const { investor } = entry;
  return (
    <View style={styles.card}>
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
          <Text style={styles.title}>{entry.title}</Text>
          <Text style={styles.meta}>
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
    backgroundColor: '#f0fdf4',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  row: { alignItems: 'center' },
  avatar: { width: 44, height: 44, borderRadius: 22 },
  title: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
  meta: { fontSize: 12, color: '#166534' },
  emoji: { fontSize: 22 },
});
