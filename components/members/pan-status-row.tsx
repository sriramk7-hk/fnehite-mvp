import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';

import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Badge, BadgeIcon, BadgeText } from '@/components/ui/badge';
import { CheckIcon, CloseCircleIcon } from '@/components/ui/icon';
import { useMembersStore } from '@/stores/membersStore';
import { getMaskedPAN } from '@/utils/util';
import { useVerify } from '@/hooks/useVerify';
import { useMessage } from '@/context/MessageContext';
import { THEME_COLORS } from '@/constants/theme';

export function PanStatusRow() {
  const pan = useMembersStore((s) => s.currentMember?.pan || '');
  const isPanVerified = useMembersStore((s) => !!s.currentMember?.isPanVerified);
  const verifyMutation = useVerify();
  const { showMessage } = useMessage();

  const onVerify = async () => {
    try {
      const res = await verifyMutation.mutateAsync({ verifyPan: true });
      showMessage({
        type: res.isPanVerified ? 'success' : 'error',
        message: res.isPanVerified ? 'PAN verified' : 'PAN verification failed. Try again.',
      });
    } catch (err: any) {
      showMessage({ type: 'error', message: err?.message || 'PAN verification failed' });
    }
  };

  return (
    <VStack style={styles.row}>
      <HStack className="items-center justify-between">
        <VStack className="flex-1">
          <Text style={styles.label}>PAN number</Text>
          <Text style={styles.value}>{getMaskedPAN(pan, true)}</Text>
        </VStack>
        <Badge
          size="md"
          variant="solid"
          action={isPanVerified ? 'success' : 'error'}
          className="rounded border"
        >
          <BadgeText>{isPanVerified ? 'VERIFIED' : 'NOT VERIFIED'}</BadgeText>
          <BadgeIcon as={isPanVerified ? CheckIcon : CloseCircleIcon} />
        </Badge>
      </HStack>

      {!isPanVerified ? (
        <Pressable onPress={onVerify} disabled={verifyMutation.isPending} style={styles.cta}>
          {verifyMutation.isPending ? (
            <HStack space="xs" className="items-center">
              <ActivityIndicator size="small" color={THEME_COLORS[500]} />
              <Text style={styles.ctaText}>Verifying…</Text>
            </HStack>
          ) : (
            <Text style={styles.ctaText}>Verify PAN</Text>
          )}
        </Pressable>
      ) : null}
    </VStack>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  label: {
    fontSize: 12,
    color: '#94a3b8',
  },
  value: {
    fontSize: 15,
    color: '#0f172a',
    fontWeight: '700',
    marginTop: 2,
  },
  cta: {
    marginTop: 10,
    alignSelf: 'flex-start',
    backgroundColor: '#cffafe',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  ctaText: {
    color: THEME_COLORS[500],
    fontWeight: '700',
    fontSize: 13,
  },
});

export default PanStatusRow;
