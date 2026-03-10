import React from 'react';
import { Surface } from '@/components/ui/surface';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { StyleSheet, View } from 'react-native';

export default function BankAccountCard({
  bankName,
  accountNumber,
  masked = true,
  onEdit,
  buttonLabel = 'Edit',
  branchName = "",
  ifscCode = "",
}: {
  bankName?: string;
  branchName?: string;
  accountNumber?: string;
  ifscCode?: string;
  masked?: boolean;
  onEdit?: () => void;
  buttonLabel?: string;
}) {
  const getMaskedAccount = (acct?: string) => {
    if (!acct) return 'Not provided';
    if (!masked) return acct;
    const last = acct.slice(-4);
    return `**** **** ${last}`;
  };

  return (
    <Surface className="p-4">
      <HStack className="items-center justify-between">
        <VStack space="xs">
          <Text className="text-sm text-typography-500">Bank</Text>
          <Text className="text-base font-bold">{bankName || 'Not linked'}</Text>
          <Text className="text-sm text-typography-600">Account Number: {getMaskedAccount(accountNumber)}</Text>
          {branchName ? <Text className="text-sm text-typography-600">Branch Name: {branchName}</Text> : null}
          {ifscCode ? <Text className="text-sm text-typography-600">IFSC Code: {ifscCode}</Text> : null}
        </VStack>

        <View style={styles.actions}>
          <Button variant="outline" onPress={onEdit}>
            <ButtonText>{buttonLabel}</ButtonText>
          </Button>
        </View>
      </HStack>
    </Surface>
  );
}

const styles = StyleSheet.create({
  actions: {
    alignItems: 'flex-end',
  },
});
