import { StyleSheet } from "react-native";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import constants from "@/constants/constants";
import BackgroundGradient from '@/components/ui/background-gradient';
import { formatWithCommas } from "@/utils/util"
import { useMembersStore } from "@/stores";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ACCENT_COLORS } from "@/constants/theme";
import { AnimatedNumber } from "@/components/ui/animated-number";

export default function MemberTotalAssets() {

  let currentMember = useMembersStore((state) => state.currentMember)

  let fundChanges = currentMember?.change || 0
  let is_fund_positive = fundChanges >= 0 ? true : false
  let investedAmounts =  currentMember?.investedAmount || 0
  let currentValue = currentMember?.currentValue || 0
  let xirr = currentMember?.xirr || 0
  let is_xirr_positive = xirr >= 0 ? true : false
  let percentage = currentMember?.percentChange || 0

  return (
    <VStack>
      <BackgroundGradient 
        style={styles.containerStyle}
        colors={[ACCENT_COLORS.finhite_blue, '#1d4ed8']}
        start={[0, 0]}
        end={[1, 1]}
      >
        <VStack className="p-6" space="xl">
          <VStack space="xs">
            <Text className="text-sm uppercase text-white/70 tracking-widest font-medium">
              CURRENT MEMBER WEALTH
            </Text>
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

          <HStack space="md">
            <VStack className="flex-1 bg-white/10 p-4 rounded-xl" space="xs">
              <Text className="text-[10px] uppercase text-white/80 font-medium tracking-wider">
                TOTAL INVESTED
              </Text>
              <AnimatedNumber 
                value={investedAmounts}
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
    </VStack>
  );
}

const styles = StyleSheet.create({
  containerStyle: {
    borderRadius: 24,
    overflow: 'hidden'
  }
})
