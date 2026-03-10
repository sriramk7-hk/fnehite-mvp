import React from 'react';
import { Surface } from '@/components/ui/surface';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { Badge, BadgeIcon, BadgeText } from '@/components/ui/badge';
import { CheckIcon, CloseCircleIcon, ClockIcon } from '@/components/ui/icon';
import { StyleSheet, View } from 'react-native';
import { useMembersStore } from '@/stores/membersStore';

type PANStatus = 'verified' | 'not_verified' | 'in_progress';

export default function PANCard({
  status = 'not_verified',
  masked = true,
}: {
  status?: PANStatus;
  masked?: boolean;
}) {

  const pan = useMembersStore((s) => s.currentMember?.pan || "");
  const getMaskedPAN = (p?: string) => {
    if (!p) return 'Not provided';
    if (!masked) return p;
    // Typical PAN is 10 chars. Mask the middle 4-5 chars for privacy.
    if (p.length <= 4) return '****';
    const start = p.slice(0, 3);
    const end = p.slice(-2);
    return `${start}*****${end}`;
  };

  const statusMap: Record<PANStatus, { label: string; action: any; Icon: any }>= {
    verified: { label: 'Verified', action: 'success', Icon: CheckIcon },
    not_verified: { label: 'Not verified', action: 'error', Icon: CloseCircleIcon },
    in_progress: { label: 'Verification in progress', action: 'warning', Icon: ClockIcon },
  };

  const s = statusMap[status];

  return (
    <Surface className="p-4">
      <HStack className="items-center justify-between">
        <VStack space="xs">
          <Text className="text-xs text-typography-500">Permanent Account Number</Text>
          <Text className="text-base font-bold">{getMaskedPAN(pan)}</Text>
        </VStack>

        <View>
          <Badge size="md" variant="solid" action={s.action} className="rounded border">
            <BadgeText>{s.label.toUpperCase()}</BadgeText>
            <BadgeIcon as={s.Icon} />
          </Badge>
        </View>
      </HStack>
    </Surface>
  );
}

const styles = StyleSheet.create({});
