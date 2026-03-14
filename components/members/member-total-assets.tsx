import { StyleSheet, View } from "react-native";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import constants from "@/constants/constants";
import BackgroundGradient from '@/components/ui/background-gradient';
import { formatWithCommas } from "@/utils/util"
import { useMembersStore } from "@/stores";

export default function MemberTotalAssets() {

  let currentMember = useMembersStore((state) => state.currentMember)

  let fundChanges = currentMember?.change || 0
  let is_fund_positive = fundChanges ? true : false
  let investedAmounts =  currentMember?.investedAmount || 0
  let percentage = currentMember?.percentChange || 0

  return (
    <VStack>
      <BackgroundGradient style={styles.containerStyle}>
        <VStack className="p-7">
          <VStack space="sm">
            <Text className="text-lg text-white">Current</Text>
            <Text className="text-5xl font-bold text-white">{constants.CURRENCY_SYMBOL} {formatWithCommas(investedAmounts)}</Text>
            <Text className={`text-xl font-medium ${is_fund_positive ? "text-green-500" : "text-red-500"}`}>
              {fundChanges} ({percentage}%)
            </Text>
          </VStack>
        </VStack>
      </BackgroundGradient>
    </VStack>
  );
}

const styles = StyleSheet.create({
  containerStyle: {
    borderTopRightRadius: 30,
    borderBottomLeftRadius: 30
  }
})
