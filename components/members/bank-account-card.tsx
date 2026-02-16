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
}: {
  bankName?: string;
  accountNumber?: string;
  masked?: boolean;
  onEdit?: () => void;
}) {
  const getMaskedAccount = (acct?: string) => {
    if (!acct) return 'Not provided';
    if (!masked) return acct;
    // show last 4 digits for privacy
    const last = acct.slice(-4);
    return `**** **** ${last}`;
  };

  return (
    <Surface className="p-4" themed>
      <HStack className="items-center justify-between">
        <VStack space="xs">
          <Text className="text-xs text-typography-500">Bank</Text>
          <Text className="text-base font-bold">{bankName || 'Not linked'}</Text>
          <Text className="text-sm text-typography-600">{getMaskedAccount(accountNumber)}</Text>
        </VStack>

        <View style={styles.actions}>
          <Button variant="outline" onPress={onEdit}>
            <ButtonText>Edit</ButtonText>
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
