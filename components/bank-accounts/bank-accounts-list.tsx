import React from 'react';
import { View, Alert } from 'react-native';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { ThemedText } from '@/components/themed-text';
import TouchableOpacityLink from "@/components/ui/touchableopacitylink";
import BankAccountCard from './bank-account-card';
import { useMembersStore } from '@/stores/membersStore';
import { useRouter } from 'expo-router';
import { Surface } from '@/components/ui/surface';
import { NoData } from '@/components/ui/no-data';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { setPrimaryBankAccount, deleteBankAccount, investorKeys } from '@/api/investors';
import { useMessage } from '@/context/MessageContext';

export default function BankAccountsList() {
  const router = useRouter();
  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore(s => s.updateCurrentMember);
  const { showMessage } = useMessage();
  const queryClient = useQueryClient();

  const banks = currentMember?.banks || [];

  const handleNavigateAddBankAccount = () => {
    router.push('/(bank-accounts)/add');
  }

  const setPrimaryMutation = useMutation({
    mutationFn: (bankId: string) => setPrimaryBankAccount(bankId, currentMember?.id || ""),
    onSuccess: (_, bankId) => {
      showMessage({ message: "Primary bank account updated", type: "success" });
      if (currentMember) {
        updateCurrentMember({
          banks: currentMember?.banks?.map((b: any) => ({
            ...b,
            isPrimary: (b.id === bankId || b._id === bankId)
          }))
        });
      }
      queryClient.invalidateQueries({ queryKey: investorKeys.all });
    },
    onError: (error: any) => {
      showMessage({ message: error.message || "Failed to set primary bank", type: "error" });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (bankId: string) => deleteBankAccount(bankId, currentMember?.id || ""),
    onSuccess: (_, bankId) => {
      showMessage({ message: "Bank account deleted", type: "success" });
      if (currentMember) {
        updateCurrentMember({
          banks: currentMember?.banks?.filter((b: any) => b.id !== bankId && b._id !== bankId)
        });
      }
      queryClient.invalidateQueries({ queryKey: investorKeys.all });
    },
    onError: (error: any) => {
      showMessage({ message: error.message || "Failed to delete bank account", type: "error" });
    }
  });

  const handleSetPrimary = (bankId: string) => {
    setPrimaryMutation.mutate(bankId);
  }

  const handleDelete = (bankId: string) => {
    Alert.alert(
      "Delete Bank Account",
      "Are you sure you want to delete this bank account?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => deleteMutation.mutate(bankId) }
      ]
    );
  }

  return (
    <Surface className="p-4 rounded-xl border border-gray-100">
      <VStack space="lg">
        <HStack className="items-center justify-between">
          <ThemedText type="subtitle" themed>Bank Accounts</ThemedText>
          <TouchableOpacityLink badge text={banks.length > 0 ? 'Link another bank' : 'Add bank'} onPress={handleNavigateAddBankAccount} />
        </HStack>

        <VStack space="sm">
          {banks.length === 0 ? (
            <NoData message="No bank accounts linked. Press the Add bank button to link your first bank account." />
          ) : (
            banks.map((b: any, i: number) => (
              <BankAccountCard
                key={b._id || i}
                id={b._id}
                {...b}
                onSetPrimary={() => handleSetPrimary(b.id)}
                onDelete={() => handleDelete(b.id)}
                isPending={setPrimaryMutation.isPending || deleteMutation.isPending}
              />
            ))
          )}
        </VStack>
      </VStack>
    </Surface>
  );
}
