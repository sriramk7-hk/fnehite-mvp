import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import * as WebBrowser from 'expo-web-browser';

import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Surface } from '@/components/ui/surface';
import { Input, InputField } from '@/components/ui/input';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { BackHeader } from '@/components/ui/back-header';
import { useMembersStore } from '@/stores/membersStore';
import { createMandate, authorizeMandate } from '@/api/mandates';
import { useMessage } from '@/context/MessageContext';
import { MANDATE_DEFAULT_MAX_AMOUNT } from '@/constants/constants';
import { getMaskedAccount } from '@/utils/util';

const TILE_COLORS = [
  { bg: '#fef3c7', fg: '#d97706' },
  { bg: '#dbeafe', fg: '#2563eb' },
  { bg: '#dcfce7', fg: '#16a34a' },
  { bg: '#fce7f3', fg: '#db2777' },
  { bg: '#ede9fe', fg: '#7c3aed' },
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

export default function CreateAutoPayScreen() {
  const { bankId } = useLocalSearchParams();
  const router = useRouter();
  const { showMessage } = useMessage();

  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);
  const banks = currentMember?.banks || [];
  const bank = banks.find((b: any) => (b.id || b._id) === bankId);

  const [mandateName, setMandateName] = useState<string>('');
  const [maxAmount, setMaxAmount] = useState<string>(MANDATE_DEFAULT_MAX_AMOUNT.toString());

  const createMutation = useMutation({
    mutationFn: async (payload: any) => {
      const mandate = await createMandate(payload);
      return mandate;
    },
    onSuccess: async (data) => {
      const mandate = data?.mandate || {};
      const updated = [...(currentMember?.mandates || []), mandate];
      updateCurrentMember({ mandates: updated });

      if (mandate?.id) {
        try {
          const resp = await authorizeMandate(mandate.id);
          if (resp?.authorizationUrl) {
            await WebBrowser.openBrowserAsync(resp.authorizationUrl);
            showMessage({
              type: 'info',
              message: "AutoPay created. It will show as active once your bank confirms authorization.",
            });
          } else {
            showMessage({ type: 'success', message: 'AutoPay created' });
          }
        } catch (err: any) {
          showMessage({
            type: 'error',
            message: err?.message || 'AutoPay created but authorization failed to open.',
          });
        }
      } else {
        showMessage({ type: 'success', message: 'AutoPay created' });
      }
      router.canGoBack() && router.back();
    },
    onError: (error: any) => {
      showMessage({ type: 'error', message: error.message || 'Failed to create AutoPay' });
    },
  });

  const onSubmit = () => {
    if (!bank) {
      showMessage({ type: 'error', message: 'Bank account not found' });
      return;
    }
    if (!maxAmount || isNaN(Number(maxAmount))) {
      showMessage({ type: 'error', message: 'Please enter a valid max amount' });
      return;
    }
    createMutation.mutate({
      bankAccountId: bank.id || (bank as any)._id,
      investorId: currentMember?.id,
      maxAmount: Number(maxAmount),
      mandateName,
    });
  };

  const color = TILE_COLORS[hashName(bank?.bankName || 'x') % TILE_COLORS.length];

  return (
    <ScreenLayout className="pb-24">
      <VStack space="lg">
        <BackHeader title="Create AutoPay" />

        <VStack space="xs">
          <Text style={styles.fieldLabel}>AutoPay Name (Optional)</Text>
          <Input variant="outline" size="lg" className="bg-white">
            <InputField
              placeholder="e.g. Monthly SIP"
              value={mandateName}
              onChangeText={setMandateName}
            />
          </Input>
        </VStack>

        <VStack space="xs">
          <Text style={styles.fieldLabel}>Bank Account</Text>
          {bank ? (
            <Surface className="rounded-xl p-4" style={styles.lockedCard}>
              <HStack space="md" className="items-center">
                <View style={[styles.avatar, { backgroundColor: color.bg }]}>
                  <Text style={[styles.avatarText, { color: color.fg }]}>
                    {initials(bank.bankName)}
                  </Text>
                </View>
                <VStack className="flex-1">
                  <Text style={styles.bankName}>{(bank.bankName || 'Unknown Bank').toUpperCase()}</Text>
                  <Text style={styles.acct}>{getMaskedAccount(bank.accountNumber, true)}</Text>
                </VStack>
                {bank.isPrimary ? (
                  <View style={styles.primaryPill}>
                    <Text style={styles.primaryText}>Primary</Text>
                  </View>
                ) : null}
              </HStack>
            </Surface>
          ) : (
            <Text style={styles.hint}>Bank not found.</Text>
          )}
        </VStack>

        <VStack space="xs">
          <Text style={styles.fieldLabel}>Max Amount</Text>
          <Input variant="outline" size="lg" className="bg-white">
            <InputField
              placeholder="100000"
              value={maxAmount}
              onChangeText={setMaxAmount}
              keyboardType="numeric"
            />
          </Input>
          <Text style={styles.hint}>
            The maximum amount that can be auto-debited per transaction.
          </Text>
        </VStack>

        <Button
          onPress={onSubmit}
          isDisabled={createMutation.isPending}
          className="mt-4 rounded-2xl h-14"
          style={styles.submit}
        >
          {createMutation.isPending && <ButtonSpinner color="#fff" />}
          <ButtonText className="text-white font-bold text-lg">Create AutoPay</ButtonText>
        </Button>
      </VStack>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  fieldLabel: {
    fontSize: 13,
    color: '#0f172a',
    fontWeight: '700',
    marginBottom: 4,
  },
  hint: {
    fontSize: 12,
    color: '#94a3b8',
    marginTop: 4,
  },
  lockedCard: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 14, fontWeight: '700' },
  bankName: { fontSize: 14, fontWeight: '800', color: '#0f172a', letterSpacing: 0.3 },
  acct: { fontSize: 12, color: '#64748b', marginTop: 2 },
  primaryPill: {
    backgroundColor: '#e0e7ff',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  primaryText: { color: '#4338ca', fontSize: 10, fontWeight: '700' },
  submit: {
    backgroundColor: '#0f172a',
  },
});
