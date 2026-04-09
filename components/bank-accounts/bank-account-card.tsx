import React from 'react';
import { Surface } from '@/components/ui/surface';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { Button, ButtonText, ButtonIcon } from '@/components/ui/button';
import { StyleSheet, View } from 'react-native';
import { ACCENT_COLORS, THEME_COLORS } from "@/constants/theme"
import { getMaskedAccount } from '@/utils/util';
import { Badge, BadgeText } from '@/components/ui/badge';
import { TrashIcon, StarIcon } from 'lucide-react-native';

export default function BankAccountCard({
  id,
  bankName,
  accountNumber,
  masked = true,
  onSetPrimary,
  onDelete,
  branchName = "",
  ifscCode = "",
  isVerified = false,
  isPrimary = false,
  isPending = false
}: {
  id: string;
  bankName?: string;
  branchName?: string;
  accountNumber?: string;
  ifscCode?: string;
  masked?: boolean;
  isVerified?: boolean;
  isPrimary?: boolean;
  onSetPrimary?: () => void;
  onDelete?: () => void;
  isPending?: boolean;
}) {

  return (
    <Surface className="p-3 rounded-xl mb-3" style={{ borderColor: isPrimary ? THEME_COLORS[500] : '#e2e8f0', borderWidth: isPrimary ? 2 : 1 }}>
      <VStack space="md">
        <HStack className='items-start justify-between'>
          <VStack className='w-[55%]'>
            <Text className="font-bold text-lg">{bankName || 'Not linked'}</Text>
          </VStack>
          <HStack space="xs" className="w-[40%] items-center justify-end">
            {isPrimary && (
              <Badge size="sm" action="info" variant="solid" className="bg-blue-600 rounded-full">
                <BadgeText className="text-white text-[10px]">PRIMARY</BadgeText>
              </Badge>
            )}
            <View style={{ backgroundColor: isVerified ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 }}>
              <Text className="text-xs text-white">{isVerified ? 'VERIFIED' : 'NOT VERIFIED'}</Text>
            </View>
          </HStack>
        </HStack>

        <VStack space="xs">
          <Text className="text-sm text-typography-600">Account Number: {getMaskedAccount(accountNumber, masked)}</Text>
          {branchName ? <Text className="text-sm text-typography-600">Branch Name: {branchName}</Text> : null}
          {ifscCode ? <Text className="text-sm text-typography-600">IFSC Code: {ifscCode}</Text> : null}
        </VStack>

        <HStack space="sm" className="justify-end border-t border-gray-100 pt-3">
          <Button
            variant="outline"
            action="negative"
            size="xs"
            onPress={onDelete}
            isDisabled={isPending || isPrimary}
            className="border-red-200"
          >
            <ButtonText className="text-red-600">Delete</ButtonText>
          </Button>

          {!isPrimary && (
            <Button
              variant="outline"
              action="primary"
              size="xs"
              onPress={onSetPrimary}
              isDisabled={isPending}
            >
              <ButtonText>Set as Primary</ButtonText>
            </Button>
          )}
        </HStack>
      </VStack>
    </Surface>
  );
}

const styles = StyleSheet.create({
  actions: {
    alignItems: 'flex-end',
  },
});
