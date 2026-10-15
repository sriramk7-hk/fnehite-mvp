import { MANDATE_STATUS, type MandateStatus } from '@/enums/payment';

import { Badge, BadgeText } from '@/components/ui/badge';
import { Button, ButtonSpinner, ButtonText } from '@/components/ui/button';
import { HStack } from '@/components/ui/hstack';
import { Surface } from '@/components/ui/surface';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import constants from '@/constants/constants';
import { formatWithCommas } from '@/utils/util';
import { Clock, Landmark } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export default function MandateCard({
  mandateName,
  bankAccountId,
  bankAccountName,
  isActive,
  maxAmount,
  status,
  startDate,
  endDate,
  onCancel,
  onResume,
  isPending
}: {
  mandateType: string;
  mandateName?: string;
  bankAccountId: string;
  bankAccountName: string;
  isActive?: boolean;
  maxAmount: number;
  status?: MandateStatus;
  startDate?: string;
  endDate?: string;
  onCancel?: () => void;
  onResume?: () => void;
  isPending?: boolean;
}) {

  const badgeColor = isActive ? '#059669' : '#dc2626';
  const badgeBg = isActive ? '#a5f3e4' : '#fde0df';
  const badgeText = isActive ? 'ACTIVE' : status === MANDATE_STATUS.PENDING_AUTH ? 'AWAITING AUTHORIZATION' : 'INACTIVE';

  return (
    <Surface className={`p-4`}>
      <VStack space="lg">

        <HStack space="md" className="items-start">
          <View className="w-12 h-12 items-center justify-center bg-gray-100 rounded-xl">
            {isActive ? <Landmark color="#333" size={24} /> : <Clock color="#888" size={24} />}
          </View>
          <VStack>
            <Text className="text-lg font-bold text-slate-800">{mandateName || 'AutoPay'}</Text>
            <Text className="text-sm text-slate-500">{bankAccountName}</Text>
          </VStack>
        </HStack>

        <HStack>
          <Badge size="sm" variant="solid" className="rounded-full px-3" style={{ backgroundColor: badgeBg }}>
            <View className="w-1.5 h-1.5 rounded-full mr-1" style={{ backgroundColor: badgeColor }} />
            <BadgeText className="text-[10px] font-bold tracking-widest" style={{ color: badgeColor }}>{badgeText}</BadgeText>
          </Badge>
        </HStack>

        <View className="flex-row flex-wrap">
          <View className="w-1/2 pr-2">
            <Text className="text-xs text-slate-500 mb-1">Max Amount</Text>
            <Text className="text-lg font-bold text-slate-800">{constants.CURRENCY_SYMBOL}{formatWithCommas(maxAmount)}</Text>
          </View>
        </View>

        <HStack>
          <View className="w-1/2 pl-2">
            <Text className="text-xs text-slate-500 mb-1">Start Date</Text>
            <Text className="text-lg font-bold text-slate-800">{startDate}</Text>
          </View>
          <View className="w-1/2 pr-2">
            <Text className="text-xs text-slate-500 mb-1">End Date</Text>
            <Text className="text-lg font-bold text-slate-800">{endDate}</Text>
          </View>
        </HStack>

        <HStack className="items-center justify-end">

          {!isActive && status === MANDATE_STATUS.PENDING_AUTH && onResume && <Button size="sm" onPress={onResume}><ButtonText>Resume / check</ButtonText></Button>}
          {isActive && onCancel ? (
            <Button size="sm" onPress={onCancel} isDisabled={isPending} className="px-6 rounded-lg border-red-100 bg-red-400">
              {isPending && <ButtonSpinner color={badgeColor} />}
              <ButtonText className="text-red-600 font-bold">Cancel AutoPay</ButtonText>
            </Button>
          ) : (
            <Button variant="outline" size="sm" isDisabled className="px-6 rounded-lg border-gray-200">
              <ButtonText className="text-gray-500 font-bold">Cancel AutoPay</ButtonText>
            </Button>
          )}
        </HStack>

      </VStack>
    </Surface>
  );
}

const styles = StyleSheet.create({
  badgeContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 1,
  },
});
