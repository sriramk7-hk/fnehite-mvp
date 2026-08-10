import React from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';
import { ShieldAlert, Check, X } from 'lucide-react-native';

import { Surface } from '@/components/ui/surface';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { useMembersStore } from '@/stores/membersStore';
import { useVerify } from '@/hooks/useVerify';
import { useMessage } from '@/context/MessageContext';

export function VerificationStatusCard() {
  const currentMember = useMembersStore((s) => s.currentMember);
  const verifyMutation = useVerify();
  const { showMessage } = useMessage();

  const panPending = !currentMember?.isPanVerified;
  const banks = currentMember?.banks || [];
  const primaryBank = banks.find((b) => b.isPrimary) || banks[0];
  const bankPending = !primaryBank?.isVerified;

  if (!panPending && !bankPending) return null;
  if (currentMember?.recordOnly) return null;

  const onVerify = async () => {
    try {
      const res = await verifyMutation.mutateAsync({
        verifyPan: panPending,
        bank: bankPending && primaryBank
          ? { ifscCode: primaryBank.ifscCode, accountNumber: primaryBank.accountNumber }
          : undefined,
      });
      const panOk = !panPending || res.isPanVerified;
      const bankOk = !bankPending || res.isBankVerified;
      showMessage({
        type: panOk && bankOk ? 'success' : 'error',
        message: panOk && bankOk ? 'Verification complete' : 'Some checks failed. Please try again.',
      });
    } catch (err: any) {
      showMessage({ type: 'error', message: err?.message || 'Verification failed' });
    }
  };

  return (
    <Surface className="p-4 rounded-xl border border-warning-200 bg-warning-50">
      <VStack space="md">
        <HStack space="sm" className="items-center">
          <ShieldAlert size={20} color="#b45309" />
          <Text className="font-bold text-base" style={{ color: '#78350f' }}>
            Verification pending
          </Text>
        </HStack>

        <VStack space="xs">
          <StatusRow label="PAN" verified={!panPending} />
          <StatusRow
            label="Bank Account"
            verified={!bankPending}
            missing={!primaryBank}
          />
        </VStack>

        <Button
          onPress={onVerify}
          isDisabled={verifyMutation.isPending || (!panPending && !primaryBank)}
          className="rounded-xl"
          style={styles.cta}
        >
          {verifyMutation.isPending ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <ButtonText className="text-white font-bold">Verify Now</ButtonText>
          )}
        </Button>
      </VStack>
    </Surface>
  );
}

function StatusRow({ label, verified, missing }: { label: string; verified: boolean; missing?: boolean }) {
  const color = verified ? '#16a34a' : missing ? '#94a3b8' : '#dc2626';
  const Icon = verified ? Check : X;
  const status = verified ? 'Verified' : missing ? 'Not linked' : 'Not verified';
  return (
    <HStack className="items-center justify-between">
      <Text style={{ color: '#0f172a', fontSize: 14 }}>{label}</Text>
      <HStack space="xs" className="items-center">
        <Icon size={14} color={color} />
        <Text style={{ color, fontSize: 13, fontWeight: '600' }}>{status}</Text>
      </HStack>
    </HStack>
  );
}

const styles = StyleSheet.create({
  cta: {
    backgroundColor: '#b45309',
  },
});

export default VerificationStatusCard;
