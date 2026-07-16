import React from 'react';
import { StyleSheet } from 'react-native';
import { Surface } from "@/components/ui/surface";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { formatWithCommas } from '@/utils/util';
import constants from '@/constants/constants';
import { ProgressBar } from '@/components/ui/progress-bar';
import { ACCENT_COLORS } from '@/constants/theme';

interface FamilyMilestoneCardProps {
  totalGoals: number;
  totalMembers: number;
  totalTargetAmount: number;
  totalInvested: number;
  totalCurrentValue: number;
  yoyChangePercent: number;
}

export const FamilyMilestoneCard = ({
  totalGoals = 0,
  totalMembers = 0,
  totalTargetAmount = 0,
  totalCurrentValue = 0,
  yoyChangePercent = 0,
}: FamilyMilestoneCardProps) => {
  const progressPercent = totalTargetAmount > 0 ? (totalCurrentValue / totalTargetAmount) * 100 : 0;
  const displayProgress = Math.min(progressPercent, 100).toFixed(0);
  const positive = yoyChangePercent >= 0;

  return (
    <Surface isGradient>
      <VStack style={styles.container} space="lg">
        <VStack space="xs">
          <Text className="text-white text-2xl font-bold font-heading">The Family Milestone</Text>
          <Text className="text-[#a0d2eb] text-sm">
            {totalGoals} active {totalGoals === 1 ? 'goal' : 'goals'} · {totalMembers} {totalMembers === 1 ? 'member' : 'members'}
          </Text>
        </VStack>

        <HStack className="justify-between items-end">
          <VStack space="xs" className="flex-1">
            <Text className="text-[#a0d2eb] text-[10px] font-bold uppercase tracking-widest">
              Combined Net Value
            </Text>
            <HStack space="sm" className="items-end">
              <Text className="text-white text-3xl font-bold">
                {constants.CURRENCY_SYMBOL}{formatWithCommas(totalCurrentValue)}
              </Text>
              <Text
                className="text-xs font-bold pb-1"
                style={{ color: positive ? '#4ade80' : '#f87171' }}
              >
                {positive ? '▲' : '▼'} {positive ? '+' : ''}{yoyChangePercent.toFixed(1)}%
              </Text>
            </HStack>
          </VStack>

          <VStack className="items-end">
            <Text className="text-white text-xl font-bold">{displayProgress}%</Text>
            <Text className="text-[#a0d2eb] text-xs">
              of {constants.CURRENCY_SYMBOL}{formatWithCommas(totalTargetAmount)} target
            </Text>
          </VStack>
        </HStack>

        <ProgressBar
          backgroundColor='#002f4b'
          fillColor={ACCENT_COLORS.finhite_green}
          percent={Number(displayProgress)}
          width="fluid"
          height={5}
        />
      </VStack>
    </Surface>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
});
