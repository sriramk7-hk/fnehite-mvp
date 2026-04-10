import { Surface } from "@/components/ui/surface";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import constants from "@/constants/constants";
import { formatWithCommas } from "@/utils/util"
import BackgroundGradient from '@/components/ui/background-gradient';
import { StyleSheet } from "react-native"
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ACCENT_COLORS } from "@/constants/theme";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Badge, BadgeText } from "@/components/ui/badge";

export default function HomeCard({
  totalAssets = 0,
  totalMembers = 0,
  fundChanges = 0,
  percentage = 0,
  currentValue = 0,
  xirr = 0
}: {
  totalAssets?: number;
  totalMembers?: number;
  fundChanges?: number;
  percentage?: number;
  currentValue?: number;
  xirr?: number;
}) {

  let is_fund_positive = fundChanges >= 0 ? true : false
  let is_xirr_positive = xirr >= 0 ? true : false

  return (
    <Surface className="overflow-hidden">
      <BackgroundGradient
        colors={[ACCENT_COLORS.finhite_blue, '#1d4ed8']}
        start={[0, 0]}
        end={[1, 1]}
      >
        <VStack className="p-6" space="xl">
          <VStack space="md">
            <HStack className="justify-between items-center">
              <Text className="text-sm uppercase text-white/70 tracking-widest font-medium">
                TOTAL FAMILY WEALTH
              </Text>
              <Badge size="md" variant="solid" action="muted" className="bg-white/20 rounded-full px-3">
                <BadgeText className="text-white text-xs font-bold">
                  {totalMembers.toString().padStart(2, "0")} MEMBERS
                </BadgeText>
              </Badge>
            </HStack>

            <VStack space="xs">
              <AnimatedNumber
                value={currentValue}
                prefix={constants.CURRENCY_SYMBOL}
                className="text-5xl font-bold text-white tracking-tight"
              />
              <HStack space="xs" className="items-center">
                <Text className="text-sm text-white/70">Today:</Text>
                <Text
                  className="text-sm font-bold"
                  style={{ color: is_fund_positive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red }}
                >
                  {is_fund_positive ? '+' : ''}{formatWithCommas(fundChanges)} ({percentage}%)
                </Text>
                <MaterialCommunityIcons
                  name={is_fund_positive ? "trending-up" : "trending-down"}
                  size={14}
                  color={is_fund_positive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red}
                />
              </HStack>
            </VStack>
          </VStack>

          <HStack space="md">
            <VStack className="flex-1 bg-white/10 p-4 rounded-xl" space="xs">
              <Text className="text-[10px] uppercase text-white/80 font-medium tracking-wider">
                TOTAL INVESTED
              </Text>
              <AnimatedNumber
                value={totalAssets}
                prefix={constants.CURRENCY_SYMBOL}
                className="text-xl font-bold text-white"
              />
            </VStack>

            <VStack className="flex-1 bg-white/10 p-4 rounded-xl" space="xs">
              <Text className="text-[10px] uppercase text-white/80 font-medium tracking-wider">
                OVERALL XIRR
              </Text>
              <HStack space="xs" className="items-center">
                <AnimatedNumber
                  value={xirr}
                  suffix="%"
                  className="text-xl font-bold"
                  style={{ color: is_xirr_positive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red }}
                />
                <MaterialCommunityIcons
                  name={is_xirr_positive ? "trending-up" : "trending-down"}
                  size={18}
                  color={is_xirr_positive ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red}
                />
              </HStack>
            </VStack>
          </HStack>
        </VStack>
      </BackgroundGradient>
    </Surface>
  );
}

const styles = StyleSheet.create({

})