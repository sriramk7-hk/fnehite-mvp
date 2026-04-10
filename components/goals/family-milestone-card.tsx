import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Surface } from "@/components/ui/surface";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { LinearGradient } from 'expo-linear-gradient';
import { formatWithCommas } from '@/utils/util';
import constants from '@/constants/constants';
import { ProgressBar } from '@/components/ui/progress-bar';
import BackgroundGradient from '@/components/ui/background-gradient';
import { ACCENT_COLORS } from '@/constants/theme';

interface FamilyMilestoneCardProps {
  totalGoals: number;
  totalTargetAmount: number;
  totalInvested: number;
  totalCurrentValue: number;
  yoyChangePercent: number;
}

export const FamilyMilestoneCard = ({
  totalGoals = 0,
  totalTargetAmount = 0,
  totalInvested = 0,
  totalCurrentValue = 0,
  yoyChangePercent = 0
}: FamilyMilestoneCardProps) => {
  const progressPercent = totalTargetAmount > 0 ? (totalCurrentValue / totalTargetAmount) * 100 : 0;
  const displayProgress = Math.min(progressPercent, 100).toFixed(0);
  const positive = yoyChangePercent >= 0;

  return (
    <Surface className="rounded-lg overflow-hidden">
      <BackgroundGradient
        style={styles.gradient}
        colors={[ACCENT_COLORS.finhite_blue, '#1d4ed8']}
        start={[0, 0]}
        end={[1, 1]}
      >
        <VStack space="md">
          <VStack space="none">
            <Text className="text-white text-3xl font-bold font-heading">The Family</Text>
            <Text className="text-white text-3xl font-bold font-heading -mt-1">Milestone</Text>
          </VStack>

          <Text className="text-[#a0d2eb] text-sm mt-1">
            Your collective aspirations are manifesting. You have surpassed {displayProgress}% of your total target across all {totalGoals} active goals.
          </Text>

          <VStack className="items-end mt-4">
            <Text className="text-[#a0d2eb] text-[10px] font-bold uppercase tracking-wider mb-1">Combined Net Value</Text>
            <Text className="text-white text-3xl font-bold mb-1">{constants.CURRENCY_SYMBOL}{formatWithCommas(totalCurrentValue)}</Text>
            <HStack space="xs" className="items-center">
              <Text className={`text-xs font-bold ${positive ? `text-success-50` : 'text-error-500'}`}>~ {positive ? '+' : ''}{yoyChangePercent.toFixed(1)}% YoY</Text>
            </HStack>
          </VStack>

          {/* Progress Bar Container */}
          <ProgressBar backgroundColor='#002f4b' fillColor={ACCENT_COLORS.finhite_green} percent={Number(displayProgress)} />

        </VStack>
      </BackgroundGradient>
    </Surface>
  );
};

const styles = StyleSheet.create({
  gradient: {
    padding: 20,
  },
});
