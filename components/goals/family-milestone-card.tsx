import React from 'react';
import { StyleSheet } from 'react-native';
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { formatWithCommas } from '@/utils/util';
import constants from '@/constants/constants';
import { ProgressBar } from '@/components/ui/progress-bar';
import { useFinhiteTheme } from '@/hooks/use-finhite-theme';
import { WHITE } from '@/constants/theme';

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
  const theme = useFinhiteTheme();
  const progressPercent = totalTargetAmount > 0 ? (totalCurrentValue / totalTargetAmount) * 100 : 0;
  const displayProgress = Math.min(progressPercent, 100).toFixed(0);
  const positive = yoyChangePercent >= 0;

  return (
    <Box
      className="rounded-2xl overflow-hidden"
      style={{ backgroundColor: theme.primary }}
    >
      <VStack style={styles.container} space="lg">
        <VStack space="xs">
          <Text className="text-2xl font-bold font-heading" style={{ color: WHITE }}>The Family Milestone</Text>
          <Text className="text-sm" style={{ color: theme.goldSoft }}>
            {totalGoals} active {totalGoals === 1 ? 'goal' : 'goals'} · {totalMembers} {totalMembers === 1 ? 'member' : 'members'}
          </Text>
        </VStack>

        <HStack className="justify-between items-end">
          <VStack space="xs" className="flex-1">
            <Text className="text-[10px] font-bold uppercase tracking-widest" style={{ color: theme.goldSoft }}>
              Combined Net Value
            </Text>
            <HStack space="sm" className="items-end">
              <Text className="text-3xl font-bold" style={{ color: WHITE }}>
                {constants.CURRENCY_SYMBOL}{formatWithCommas(totalCurrentValue)}
              </Text>
              <Text
                className="text-xs font-bold pb-1"
                style={{ color: positive ? theme.greenSoft : theme.dangerSoft }}
              >
                {positive ? '▲' : '▼'} {positive ? '+' : ''}{yoyChangePercent.toFixed(1)}%
              </Text>
            </HStack>
          </VStack>

          <VStack className="items-end">
            <Text className="text-xl font-bold" style={{ color: WHITE }}>{displayProgress}%</Text>
            <Text className="text-xs" style={{ color: theme.goldSoft }}>
              of {constants.CURRENCY_SYMBOL}{formatWithCommas(totalTargetAmount)} target
            </Text>
          </VStack>
        </HStack>

        <ProgressBar
          backgroundColor={theme.primaryDeep}
          fillColor={theme.green}
          percent={Number(displayProgress)}
          width="fluid"
          height={5}
        />
      </VStack>
    </Box>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
});
