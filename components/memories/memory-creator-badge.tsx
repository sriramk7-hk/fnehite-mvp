import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import { Image } from '@/components/ui/image';
import { getR2PublicUrl } from '@/utils/upload';
import { getRoleLabel } from '@/utils/memory';
import type { InvestorSummary } from '@/api/memories';

interface Props {
  investor?: InvestorSummary;
  size?: number;
}

export const MemoryCreatorBadge: React.FC<Props> = ({ investor, size = 20 }) => {
  if (!investor) return null;
  return (
    <HStack space="xs" style={styles.row}>
      {investor.profileImage ? (
        <Image
          source={{ uri: getR2PublicUrl(investor.profileImage) }}
          className="rounded-full"
          style={{ width: size, height: size, borderRadius: size / 2 }}
          alt={investor.name}
        />
      ) : (
        <InitialAvatar name={investor.name} size={size} />
      )}
      <Text style={styles.name}>{investor.name}</Text>
      <Text style={styles.role}>· {getRoleLabel(investor.role)}</Text>
    </HStack>
  );
};

const styles = StyleSheet.create({
  row: { alignItems: 'center' },
  name: { fontSize: 12, fontWeight: '700', color: '#0f172a' },
  role: { fontSize: 12, color: '#64748b' },
});
