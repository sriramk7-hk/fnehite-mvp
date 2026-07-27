import React, { useState } from 'react';
import { View } from 'react-native';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { VStack } from '@/components/ui/vstack';
import { ThemedText } from '@/components/themed-text';
import { PrimaryActionButton } from '@/components/auth/registration/primary-action-button';
import {
  BankAccountFields,
  isBankAccountFieldsValid,
  type BankAccountFieldsValue,
} from '@/components/bank-accounts/bank-account-fields';
import { addBankAccount } from '@/api/investors';
import { useMessage } from '@/context/MessageContext';
import { useMembersStore } from '@/stores/membersStore';

const EMPTY: BankAccountFieldsValue = {
  ifscCode: '',
  accountNumber: '',
  primaryAccountHolderName: '',
  bankName: '',
  branchName: '',
};

export function LinkBankAccount() {
  const { showMessage } = useMessage();
  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);
  const router = useRouter();

  const [form, setForm] = useState<BankAccountFieldsValue>({
    ...EMPTY,
    primaryAccountHolderName: currentMember?.name || '',
  });

  const addMutation = useMutation({
    mutationFn: (payload: any) => {
      if (!currentMember) throw new Error('No current member selected');
      return addBankAccount({ bankaccountObj: payload, investorprofileId: currentMember.id });
    },
    onSuccess(data) {
      const bankToAdd = data?.bankaccount || {
        id: data?.bankaccount?._id,
        bankName: form.bankName || 'Unknown',
        ifscCode: form.ifscCode.trim(),
        accountNumber: form.accountNumber.trim(),
        branchName: form.branchName || '',
        primaryAccountHolderName: form.primaryAccountHolderName.trim() || '',
        isVerified: false,
      };

      updateCurrentMember({
        banks: [...(currentMember?.banks || []), bankToAdd],
      });
      showMessage({ type: 'success', message: 'Bank linked to member' });
      setForm({ ...EMPTY });
      if (router.canGoBack()) router.back();
    },
    onError(error: any) {
      showMessage({ type: 'error', message: error.message || 'Failed to add bank account' });
    },
  });

  const canSubmit = isBankAccountFieldsValid(form) && !addMutation.isPending;

  const onAddPress = () => {
    if (!canSubmit) return;
    addMutation.mutate({
      primaryAccountHolderName: form.primaryAccountHolderName.trim(),
      bankName: form.bankName || '',
      branchName: form.branchName || '',
      ifscCode: form.ifscCode.trim(),
      accountNumber: form.accountNumber.trim(),
      isVerified: false,
    });
  };

  return (
    <View>
      <VStack space="lg">
        <ThemedText type="title" themed className="text-center">Link a Bank Account</ThemedText>

        <BankAccountFields
          value={form}
          onChange={(patch) => setForm((prev) => ({ ...prev, ...patch }))}
          defaultHolderName={currentMember?.name}
        />

        <PrimaryActionButton
          label={addMutation.isPending ? 'Adding…' : 'Add Bank Account'}
          onPress={onAddPress}
          disabled={!canSubmit}
          loading={addMutation.isPending}
        />
      </VStack>
    </View>
  );
}

export default LinkBankAccount;
