import React from 'react';
import { Surface } from '@/components/ui/surface';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { Button, ButtonText } from '@/components/ui/button';
import { StyleSheet, View } from 'react-native';
import { ACCENT_COLORS } from "@/constants/theme"
import { getMaskedAccount } from '@/utils/util';

export default function BankAccountCard({
  bankName,
  accountNumber,
  masked = true,
  onEdit,
  buttonLabel = 'Edit',
  branchName = "",
  ifscCode = "",
  isVerified = false
}: {
  bankName?: string;
  branchName?: string;
  accountNumber?: string;
  ifscCode?: string;
  masked?: boolean;
  isVerified?: boolean;
  onEdit?: () => void;
  buttonLabel?: string;
}) {

  return (
    <Surface className="p-4" style={{ borderColor: isVerified ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red, borderWidth: 1 }}>


      <HStack className='items-center justify-between'>
        <Text className="text-sm text-typography-500">Bank</Text>
        <View style={{ backgroundColor: isVerified ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
          <Text className="text-xs text-white">{isVerified ? 'VERIFIED' : 'NOT VERIFIED'}</Text>
        </View>
      </HStack>
      <HStack className="items-center justify-between">
        <VStack space="xs" className='w-[70%]'>
          <Text className="text-base font-bold">{bankName || 'Not linked'}</Text>
          <Text className="text-sm text-typography-600">Account Number: {getMaskedAccount(accountNumber, masked)}</Text>
          {branchName ? <Text className="text-sm text-typography-600">Branch Name: {branchName}</Text> : null}
          {ifscCode ? <Text className="text-sm text-typography-600">IFSC Code: {ifscCode}</Text> : null}
        </VStack>

        <View style={styles.actions} className='w-[25%]'>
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
