import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import BackgroundGradient from "@/components/ui/background-gradient";
import { AnimatedNumber } from "@/components/ui/animated-number";
import constants from "@/constants/constants";
import { ACCENT_COLORS } from "@/constants/theme";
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

const GRADIENT_COLORS = ["#3b8bff", "#1f6fe5"];

export function WealthCard({
  title,
  currentValue,
  todayChange,
  todayPercent,
  totalInvested,
  xirr,
  rightSlot,
}: WealthCardProps) {
  const isFundPositive = todayChange >= 0;
  const isXirrPositive = xirr >= 0;
  const positiveColor = ACCENT_COLORS.finhite_green;
  const negativeColor = ACCENT_COLORS.finhite_red;

  return (
    <Box className="rounded-3xl overflow-hidden">
      <BackgroundGradient colors={GRADIENT_COLORS} start={[0, 0]} end={[1, 1]}>
        <VStack className="px-6 pt-4 pb-4" space="2xl">
          <VStack space="sm">
            <HStack className="justify-between items-center">
              <Text className="text-sm uppercase text-white/70 tracking-widest font-medium">
                {title}
              </Text>
              {rightSlot}
            </HStack>

            <AnimatedNumber
              value={currentValue}
              prefix={constants.CURRENCY_SYMBOL}
              className="text-5xl font-bold text-white tracking-tight"
            />

            <HStack space="xs" className="items-center">
              <Text className="text-sm text-white/70">Today:</Text>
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
            <VStack className="flex-1 bg-white/15 px-4 pt-2 rounded-2xl">
              <Text className="text-[10px] uppercase text-white/80 font-medium tracking-wider">
                TOTAL INVESTED
              </Text>
              <AnimatedNumber
                value={totalInvested}
                prefix={constants.CURRENCY_SYMBOL}
                className="text-xl font-bold text-white"
              />
            </VStack>

            <VStack className="flex-1 bg-white/15 px-4 pt-2 rounded-2xl">
              <Text className="text-[10px] uppercase text-white/80 font-medium tracking-wider">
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
      </BackgroundGradient>
    </Box>
  );
}
