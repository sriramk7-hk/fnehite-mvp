import React from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { CheckCircle, Info, Pencil } from 'lucide-react-native';

import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Surface } from '@/components/ui/surface';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { Pressable } from '@/components/ui/pressable';
import { BackHeader } from '@/components/ui/back-header';
import { AutoPayCard } from '@/components/bank-accounts/autopay-card';
import { useMembersStore } from '@/stores/membersStore';
import { cancelMandate, investorKeys, setPrimaryBankAccount } from '@/api/investors';
import { useMessage } from '@/context/MessageContext';
import { getMaskedAccount } from '@/utils/util';
import { useVerify } from '@/hooks/useVerify';
import { THEME_COLORS } from '@/constants/theme';

const TILE_COLORS = [
  { bg: '#fef3c7', fg: '#d97706' },
  { bg: '#dbeafe', fg: '#2563eb' },
  { bg: '#dcfce7', fg: '#16a34a' },
  { bg: '#fce7f3', fg: '#db2777' },
];
function hashName(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h << 5) - h + name.charCodeAt(i);
  return Math.abs(h);
}
function initials(name: string) {
  const parts = (name || '').trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

export default function BankDetailsScreen() {
  const { bankId } = useLocalSearchParams();
  const router = useRouter();
  const { showMessage } = useMessage();
  const queryClient = useQueryClient();

  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);
  const banks = currentMember?.banks || [];
  const bank = banks.find((b: any) => (b.id || b._id) === bankId);

  const mandates = (currentMember?.mandates || []).filter(
    (m: any) => m.bankAccountId === bankId || m.bankAccountId === bank?.id || m.bankAccountId === (bank as any)?._id
  );

  const verifyMutation = useVerify();

  const handleVerify = async () => {
    if (!bank) return;
    try {
      const { isBankVerified } = await verifyMutation.mutateAsync({
        bank: { ifscCode: bank.ifscCode, accountNumber: bank.accountNumber },
      });
      showMessage({
        type: isBankVerified ? 'success' : 'error',
        message: isBankVerified ? 'Bank verified' : 'Verification failed. Please try again.',
      });
    } catch (error: any) {
      showMessage({ type: 'error', message: error.message || 'Verification failed' });
    }
  };

  const setPrimaryMutation = useMutation({
    mutationFn: () => {
      if (!currentMember?.id || !bank) throw new Error('Missing member or bank');
      return setPrimaryBankAccount((bank.id || (bank as any)._id) as string, currentMember.id);
    },
    onSuccess: () => {
      const targetId = bank?.id || (bank as any)?._id;
      updateCurrentMember({
        banks: (currentMember?.banks || []).map((b: any) => ({
          ...b,
          isPrimary: (b.id || b._id) === targetId,
        })),
      });
      showMessage({ type: 'success', message: 'Set as primary bank' });
      queryClient.invalidateQueries({ queryKey: investorKeys.all });
    },
    onError: (error: any) => {
      showMessage({ type: 'error', message: error.message || 'Failed to set primary bank' });
    },
  });

  const cancelMutation = useMutation({
    mutationFn: (mandateId: string) => cancelMandate(mandateId),
    onSuccess: (_, mandateId) => {
      showMessage({ message: 'AutoPay cancelled successfully', type: 'success' });
      if (currentMember) {
        updateCurrentMember({
          mandates: currentMember.mandates?.filter((m) => m.id !== mandateId),
        });
      }
      queryClient.invalidateQueries({ queryKey: investorKeys.all });
    },
    onError: (error: any) => {
      showMessage({ message: error.message || 'Failed to cancel AutoPay', type: 'error' });
    },
  });

  const handleCancel = (mandateId: string, mandateName?: string) => {
    Alert.alert(
      'Cancel AutoPay',
      `Are you sure you want to cancel${mandateName ? ` "${mandateName}"` : ''}?`,
      [
        { text: 'No', style: 'cancel' },
        { text: 'Yes, Cancel', style: 'destructive', onPress: () => cancelMutation.mutate(mandateId) },
      ]
    );
  };

  if (!bank) {
    return (
      <ScreenLayout>
        <VStack space="md">
          <BackHeader title="Bank Details" />
          <Text>Bank not found.</Text>
        </VStack>
      </ScreenLayout>
    );
  }

  const color = TILE_COLORS[hashName(bank.bankName || 'x') % TILE_COLORS.length];

  return (
    <ScreenLayout className="pb-24">
      <VStack space="lg">
        <BackHeader title="Bank Details" />

        <Surface className="rounded-2xl p-5">
          <VStack space="md" className="items-center">
            <View style={[styles.avatar, { backgroundColor: color.bg }]}>
              <Text style={[styles.avatarText, { color: color.fg }]}>{initials(bank.bankName)}</Text>
            </View>
            <Text style={styles.bankName}>{(bank.bankName || 'Unknown Bank').toUpperCase()}</Text>
            {bank.isPrimary ? (
              <HStack space="xs" className="items-center" style={styles.primaryPill}>
                <Text style={styles.primaryText}>Primary bank</Text>
                <Info size={12} color="#4338ca" />
              </HStack>
            ) : null}
          </VStack>

          <VStack style={{ marginTop: 16 }}>
            <View style={styles.divider} />
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Account number</Text>
              <Text style={styles.fieldValue}>{getMaskedAccount(bank.accountNumber, true)}</Text>
            </View>
            <View style={styles.divider} />
            <HStack className="items-center justify-between" style={styles.field}>
              <VStack className="flex-1">
                <Text style={styles.fieldLabel}>IFSC Code</Text>
                <Text style={styles.fieldValue}>{bank.ifscCode || '—'}</Text>
              </VStack>
              <Pressable onPress={() => Alert.alert('Edit IFSC', 'Coming soon')}>
                <Pencil size={16} color="#94a3b8" />
              </Pressable>
            </HStack>
            <View style={styles.divider} />
            <View style={styles.field}>
              <Text style={styles.fieldLabel}>Bank branch</Text>
              <Text style={styles.fieldValue}>{bank.branchName || '—'}</Text>
            </View>
            <View style={styles.divider} />
            <HStack className="items-center justify-between" style={styles.field}>
              <VStack className="flex-1">
                <Text style={styles.fieldLabel}>Status</Text>
                <HStack space="xs" className="items-center">
                  <CheckCircle size={16} color={bank.isVerified ? '#16a34a' : '#94a3b8'} />
                  <Text style={[styles.fieldValue, { color: bank.isVerified ? '#16a34a' : '#64748b' }]}>
                    {bank.isVerified ? 'Verified' : 'Not verified'}
                  </Text>
                </HStack>
              </VStack>
              {!bank.isVerified ? (
                <Pressable
                  onPress={handleVerify}
                  disabled={verifyMutation.isPending}
                  style={styles.verifyPill}
                >
                  {verifyMutation.isPending ? (
                    <HStack space="xs" className="items-center">
                      <ActivityIndicator size="small" color={THEME_COLORS[500]} />
                      <Text style={styles.verifyPillText}>Verifying…</Text>
                    </HStack>
                  ) : (
                    <Text style={styles.verifyPillText}>Verify now</Text>
                  )}
                </Pressable>
              ) : null}
            </HStack>
          </VStack>

          {!bank.isPrimary ? (
            <Button
              className="mt-4 rounded-xl"
              style={styles.primaryBtn}
              onPress={() => setPrimaryMutation.mutate()}
              isDisabled={setPrimaryMutation.isPending}
            >
              {setPrimaryMutation.isPending && <ButtonSpinner color="#fff" />}
              <ButtonText className="text-white font-bold">Set as primary</ButtonText>
            </Button>
          ) : null}

          <Button
            variant="outline"
            className="mt-3 rounded-xl"
            onPress={() => router.push(`/(bank-accounts)/${bankId}/create-autopay`)}
          >
            <ButtonText style={{ color: '#0f172a', fontWeight: '700' }}>Create AutoPay</ButtonText>
          </Button>
        </Surface>

        <Text style={styles.autoPayHeader}>AutoPays</Text>

        {mandates.length === 0 ? (
          <Text style={styles.emptyText}>No AutoPays for this bank yet.</Text>
        ) : (
          mandates.map((m: any) => (
            <AutoPayCard
              key={m.id}
              mandateName={m.mandateName}
              bankAccountName={m.bankAccountName || bank.bankName}
              isActive={m.isActive}
              maxAmount={m.maxAmount}
              startDate={m.startDate}
              endDate={m.endDate}
              onCancel={() => handleCancel(m.id, m.mandateName)}
              isPending={cancelMutation.isPending && cancelMutation.variables === m.id}
            />
          ))
        )}
      </VStack>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 20, fontWeight: '700' },
  bankName: { fontSize: 18, fontWeight: '800', color: '#0f172a', letterSpacing: 0.3 },
  primaryPill: {
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  primaryText: { color: '#4338ca', fontSize: 12, fontWeight: '700' },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
  field: {
    paddingVertical: 12,
  },
  fieldLabel: { fontSize: 12, color: '#94a3b8' },
  fieldValue: { fontSize: 15, color: '#0f172a', fontWeight: '700', marginTop: 2 },
  autoPayHeader: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  emptyText: {
    color: '#64748b',
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 12,
  },
  primaryBtn: {
    backgroundColor: THEME_COLORS[500],
  },
  verifyPill: {
    backgroundColor: '#cffafe',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  verifyPillText: {
    color: THEME_COLORS[500],
    fontWeight: '700',
    fontSize: 13,
  },
});
