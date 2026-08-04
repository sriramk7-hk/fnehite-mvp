import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { AnimatedNumber } from "@/components/ui/animated-number";
import constants from "@/constants/constants";
import { useFinhiteTheme } from "@/hooks/use-finhite-theme";
import { formatWithCommas } from "@/utils/util";

interface WealthCardProps {
  title: string;
  currentValue: number;
  todayChange: number;
  todayPercent: number;
  totalInvested: number;
  xirr: number;
  rightSlot?: React.ReactNode;
}

export function WealthCard({
  title,
  currentValue,
  todayChange,
  todayPercent,
  totalInvested,
  xirr,
  rightSlot,
}: WealthCardProps) {
  const theme = useFinhiteTheme();
  const isFundPositive = todayChange >= 0;
  const isXirrPositive = xirr >= 0;
  const positiveColor = theme.greenSoft;
  const negativeColor = theme.dangerSoft;

  return (
    <Box
      className="rounded-3xl overflow-hidden"
      style={{ backgroundColor: theme.primary }}
    >
      <VStack className="px-6 pt-4 pb-4" space="2xl">
        <VStack space="sm">
          <HStack className="justify-between items-center">
            <Text
              className="text-sm uppercase tracking-widest font-medium"
              style={{ color: theme.onPrimary, opacity: 0.7 }}
            >
              {title}
            </Text>
            {rightSlot}
          </HStack>

          <AnimatedNumber
            value={currentValue}
            prefix={constants.CURRENCY_SYMBOL}
            className="text-5xl font-bold tracking-tight"
            style={{ color: theme.onPrimary }}
          />

          <HStack space="xs" className="items-center">
            <Text className="text-sm" style={{ color: theme.onPrimary, opacity: 0.7 }}>Today:</Text>
            <Text
              className="text-sm font-bold"
              style={{ color: isFundPositive ? positiveColor : negativeColor }}
            >
              {isFundPositive ? "+" : ""}
              {constants.CURRENCY_SYMBOL}
              {formatWithCommas(todayChange)} ({todayPercent.toFixed(2)}%)
            </Text>
          </HStack>
        </VStack>

        <HStack space="md">
          <VStack className="flex-1 px-4 pt-2 rounded-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
            <Text className="text-[10px] uppercase font-medium tracking-wider" style={{ color: theme.onPrimary, opacity: 0.8 }}>
              TOTAL INVESTED
            </Text>
            <AnimatedNumber
              value={totalInvested}
              prefix={constants.CURRENCY_SYMBOL}
              className="text-xl font-bold"
              style={{ color: theme.onPrimary }}
            />
          </VStack>

          <VStack className="flex-1 px-4 pt-2 rounded-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
            <Text className="text-[10px] uppercase font-medium tracking-wider" style={{ color: theme.onPrimary, opacity: 0.8 }}>
              OVERALL XIRR
            </Text>
            <HStack space="xs" className="items-center">
              <AnimatedNumber
                value={xirr}
                suffix="%"
                className="text-xl font-bold"
                style={{ color: isXirrPositive ? positiveColor : negativeColor }}
              />
              <Ionicons
                name={isXirrPositive ? "arrow-up-outline" : "arrow-down-outline"}
                size={16}
                color={isXirrPositive ? positiveColor : negativeColor}
              />
            </HStack>
          </VStack>
        </HStack>
      </VStack>
    </Box>
  );
}
