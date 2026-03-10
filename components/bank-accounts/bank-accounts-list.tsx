import React from 'react';
import { View } from 'react-native';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { ThemedText } from '@/components/themed-text';
import { Button, ButtonText } from '@/components/ui/button';
import BankAccountCard from './bank-account-card';
import { useMembersStore } from '@/stores/membersStore';
import { useRouter } from 'expo-router';
import { Surface } from '@/components/ui/surface';
import { NoData } from '@/components/ui/no-data';

export default function BankAccountsList() {
  const router = useRouter();
  const currentMember = useMembersStore((s) => s.currentMember);

  const banks = currentMember?.banks || [];

  const handleNavigateAddBankAccount = () => {
    router.push('/(bank-accounts)/add');
  }

  const handleEditBankAccount = (accountNumber: string) => {
    return;
    router.push(`/(bank-accounts)/edit/${encodeURIComponent(accountNumber)}`);
  }

  return (
    <VStack space="md">
      <Surface className="p-4">
        <HStack className="items-center justify-between">
            <ThemedText type="subtitle" themed>Bank Accounts</ThemedText>
            <Button onPress={handleNavigateAddBankAccount}>
                <ButtonText>{banks.length > 0 ? 'Link another bank' : 'Add bank'}</ButtonText>
            </Button>
        </HStack>
      </Surface>

      <VStack space="sm">
        {banks.length === 0 ? (
          <NoData message="No bank accounts linked. Press the Add bank button to link your first bank account." />
        ) : (
          banks.map((b, i) => (
            <BankAccountCard
              key={i}
              {...b}
              onEdit={() => handleEditBankAccount(b.accountNumber)}
            />
          ))
        )}
      </VStack>
    </VStack>
  );
}
