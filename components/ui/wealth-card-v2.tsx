import React from "react";
import { View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, {
  Path,
  Circle,
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
} from "react-native-svg";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { AnimatedNumber } from "@/components/ui/animated-number";
import constants from "@/constants/constants";
import { useFinhiteTheme } from "@/hooks/use-finhite-theme";

interface WealthCardV2Props {
  title: string;
  currentValue: number;
  todayChange: number;
  todayPercent: number;
  totalInvested: number;
  xirr: number;
  rightSlot?: React.ReactNode;
}

const GRADIENT_COLORS = ["#40309B", "#5A46C6", "#7B62E8"] as const;
const CHART_PATH_AREA =
  "M0 62 C40 58 62 52 92 48 S150 44 180 34 S250 26 320 10 V74 H0 Z";
const CHART_PATH_LINE =
  "M0 62 C40 58 62 52 92 48 S150 44 180 34 S250 26 320 10";

export function WealthCardV2({
  title,
  currentValue,
  todayPercent,
  totalInvested,
  xirr,
  rightSlot,
}: WealthCardV2Props) {
  const theme = useFinhiteTheme();
  const isDayPositive = todayPercent >= 0;
  const isReturnsPositive = currentValue - totalInvested >= 0;
  const isXirrPositive = xirr >= 0;
  const positiveColor = theme.greenSoft;
  const negativeColor = theme.dangerSoft;
  const dividerColor = "rgba(255,255,255,0.20)";
  const estReturns = Math.abs(currentValue - totalInvested);

  return (
    <View style={{ borderRadius: 24, overflow: "hidden" }}>
      <LinearGradient
        colors={GRADIENT_COLORS}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: 22 }}
      >
        <VStack space="md">
          <HStack className="justify-between items-start">
            <VStack space="xs">
              <Text
                className="text-xs uppercase tracking-widest font-semibold"
                style={{ color: theme.onPrimary, opacity: 0.7 }}
              >
                {title}
              </Text>
              <AnimatedNumber
                value={currentValue}
                prefix={constants.CURRENCY_SYMBOL}
                style={{
                  color: theme.onPrimary,
                  fontSize: 31,
                  fontWeight: "800",
                  letterSpacing: -0.9,
                }}
              />
            </VStack>
            {rightSlot ?? (
              <View
                style={{
                  paddingHorizontal: 11,
                  paddingVertical: 5,
                  borderRadius: 999,
                  backgroundColor: "rgba(255,255,255,0.18)",
                  alignSelf: "flex-start",
                  marginTop: 4,
                }}
              >
                <Text
                  style={{
                    color: isDayPositive ? positiveColor : negativeColor,
                    fontSize: 11,
                    fontWeight: "700",
                  }}
                >
                  {isDayPositive ? "▲ +" : "▼ "}
                  {todayPercent.toFixed(1)}%
                </Text>
              </View>
            )}
          </HStack>

          {/* <Svg
            viewBox="0 0 320 74"
            width="100%"
            height={74}
            preserveAspectRatio="none"
          >
            <Defs>
              <SvgLinearGradient
                id="wealthChartFill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <Stop offset="0" stopColor="#FFFFFF" stopOpacity={0.28} />
                <Stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
              </SvgLinearGradient>
            </Defs>
            <Path d={CHART_PATH_AREA} fill="url(#wealthChartFill)" />
            <Path
              d={CHART_PATH_LINE}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={2.5}
              strokeLinecap="round"
            />
            <Circle
              cx={320}
              cy={10}
              r={4.5}
              fill="#FFFFFF"
              stroke={GRADIENT_COLORS[2]}
              strokeWidth={2.5}
            />
          </Svg> */}

          <HStack
            style={{
              borderTopWidth: 1,
              borderTopColor: dividerColor,
              paddingTop: 14,
            }}
          >
            <VStack className="flex-1" space="xs">
              <Text
                style={{
                  color: theme.onPrimary,
                  opacity: 0.7,
                  fontSize: 11,
                  fontWeight: "600",
                }}
              >
                Invested
              </Text>
              <AnimatedNumber
                value={totalInvested}
                prefix={constants.CURRENCY_SYMBOL}
                style={{
                  color: theme.onPrimary,
                  fontSize: 14.5,
                  fontWeight: "700",
                }}
              />
            </VStack>

            <VStack
              className="flex-1"
              space="xs"
              style={{
                borderLeftWidth: 1,
                borderLeftColor: dividerColor,
                paddingLeft: 14,
              }}
            >
              <Text
                style={{
                  color: theme.onPrimary,
                  opacity: 0.7,
                  fontSize: 11,
                  fontWeight: "600",
                }}
              >
                Est. returns
              </Text>
              <AnimatedNumber
                value={Number(estReturns.toFixed(2))}
                decimals={2}
                prefix={`${isReturnsPositive ? "+" : "−"}${constants.CURRENCY_SYMBOL}`}
                style={{
                  color: isReturnsPositive ? positiveColor : negativeColor,
                  fontSize: 14.5,
                  fontWeight: "700",
                }}
              />
            </VStack>

            <VStack
              className="flex-1"
              space="xs"
              style={{
                borderLeftWidth: 1,
                borderLeftColor: dividerColor,
                paddingLeft: 14,
              }}
            >
              <Text
                style={{
                  color: theme.onPrimary,
                  opacity: 0.7,
                  fontSize: 11,
                  fontWeight: "600",
                }}
              >
                XIRR
              </Text>
              <AnimatedNumber
                value={Number(xirr.toFixed(2))}
                suffix="%"
                style={{
                  color: isXirrPositive ? positiveColor : negativeColor,
                  fontSize: 14.5,
                  fontWeight: "700",
                }}
              />
            </VStack>
          </HStack>

          <Text
            style={{
              color: theme.onPrimary,
              opacity: 0.6,
              fontSize: 11,
              lineHeight: 15,
              marginTop: 4,
            }}
          >
            Returns are estimates based on current market value, not guaranteed.
          </Text>
        </VStack>
      </LinearGradient>
    </View>
  );
}
