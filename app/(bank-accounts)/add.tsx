import React, { useState } from 'react';
import { ImageBackground, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useMutation } from '@tanstack/react-query';

import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { BackHeader } from '@/components/ui/back-header';
import { addBankAccount } from '@/api/investors';
import { useMessage } from '@/context/MessageContext';
import { useMembersStore } from '@/stores/membersStore';
import { useVerify } from '@/hooks/useVerify';
import { GRADIENT_BACKGROUND_1 } from '@/constants/images';
import { THEME_COLORS } from '@/constants/theme';
import { BankAccountFields, BankAccountFieldsValue, isBankAccountFieldsValid } from '@/components/bank-accounts/bank-account-fields';

export default function LinkBankAccountScreen() {
  const router = useRouter();
  const { showMessage } = useMessage();
  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);

  const [bank, setBank] = useState<BankAccountFieldsValue>({
    ifscCode: '',
    accountNumber: '',
    primaryAccountHolderName: currentMember?.name || '',
    bankName: '',
    branchName: '',
  });

  const verifyMutation = useVerify();

  const addMutation = useMutation({
    mutationFn: (payload: any) => {
      if (!currentMember) throw new Error('No current member selected');
      return addBankAccount({ bankaccountObj: payload, investorprofileId: currentMember.id });
    },
    onSuccess: async (data) => {
      const bankToAdd = data?.bankaccount || {
        id: data?.bankaccount?._id,
        bankName: bank.bankName || 'Unknown',
        ifscCode: bank.ifscCode,
        accountNumber: bank.accountNumber,
        branchName: bank.branchName || '',
        primaryAccountHolderName: bank.primaryAccountHolderName,
        isVerified: false,
      };
      updateCurrentMember({ banks: [...(currentMember?.banks || []), bankToAdd] });

      try {
        const { isBankVerified } = await verifyMutation.mutateAsync({
          bank: { ifscCode: bank.ifscCode, accountNumber: bank.accountNumber },
        });
        showMessage({
          type: isBankVerified ? 'success' : 'error',
          message: isBankVerified
            ? 'Bank added & verified'
            : 'Bank added. Verification failed — you can retry from Bank Details.',
        });
      } catch {
        showMessage({ type: 'error', message: 'Bank added but verification failed to run.' });
      }

      router.canGoBack() && router.back();
    },
    onError: (error: any) => {
      showMessage({ type: 'error', message: error.message || 'Failed to add bank account' });
    },
  });

  const onAdd = () => {
    if (!isBankAccountFieldsValid(bank)) {
      showMessage({ type: 'error', message: 'Please fetch bank details first' });
      return;
    }
    addMutation.mutate({
      primaryAccountHolderName: bank.primaryAccountHolderName.trim(),
      bankName: bank.bankName || '',
      branchName: bank.branchName || '',
      ifscCode: bank.ifscCode,
      accountNumber: bank.accountNumber.trim(),
      isVerified: false,
    });
  };

  const busy = addMutation.isPending || verifyMutation.isPending;

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_1} className="flex-1" resizeMode="cover">
      <ScreenLayout className="pb-24">
        <VStack space="lg">
          <BackHeader title="" />

          <VStack space="xs" className="items-center">
            <Heading size="xl" style={styles.title}>Link a Bank Account</Heading>
            <Text style={styles.subtitle}>We'll fetch and verify your bank in seconds.</Text>
          </VStack>

          <BankAccountFields
            value={bank}
            onChange={(patch) => setBank((prev) => ({ ...prev, ...patch }))}
            defaultHolderName={currentMember?.name}
          />

          {bank.bankName ? (
            <Button onPress={onAdd} isDisabled={busy} className="mt-4 rounded-2xl h-14" style={styles.submit}>
              {busy && <ButtonSpinner color="#fff" />}
              <ButtonText className="text-white font-bold text-lg">
                {verifyMutation.isPending ? 'Verifying…' : addMutation.isPending ? 'Adding…' : 'Add Bank Account'}
              </ButtonText>
            </Button>
          ) : null}
        </VStack>
      </ScreenLayout>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  title: {
    color: THEME_COLORS[500],
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#475569',
    fontSize: 13,
    textAlign: 'center',
  },
  submit: {
    backgroundColor: '#0f172a',
  },
});
