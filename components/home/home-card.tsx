import { Surface } from "@/components/ui/surface";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import constants from "@/constants/constants";
import { formatWithCommas } from "@/utils/util"
import BackgroundGradient from '@/components/ui/background-gradient';
import { StyleSheet } from "react-native"

export default function HomeCard({
  totalAssets = 0,
  totalMembers = 0,
  fundChanges = 0,
  percentage = 0
}: {
  totalAssets?: number;
  totalMembers?: number;
  fundChanges?: number;
  percentage?: number;
}) {

  let is_fund_positive = fundChanges >= 0 ? true : false

  return (
    <BackgroundGradient style={styles.containerStyle}>
      <VStack className="p-7" space="lg">
        <VStack className="flex-3 pr-4 flex-grow" space="xs">
          <Text className="text-lg text-white">Assets</Text>
          <Text className="text-5xl font-bold text-white">{constants.CURRENCY_SYMBOL} {formatWithCommas(totalAssets)}</Text>
          <Text className={`text-xl font-medium ${is_fund_positive ? "text-green-500" : "text-red-500"}`}>
            {fundChanges} ({percentage}%)
          </Text>
        </VStack>
        <VStack className="items-end">
          <Text className="text-lg text-white">Total Members</Text>
          <Text className="text-5xl font-bold text-white">{totalMembers.toString().padStart(2, "0")}</Text>
        </VStack>
      </VStack>
    </BackgroundGradient>
  );
}

const styles = StyleSheet.create({
  containerStyle: {
    borderTopRightRadius: 30,
    borderBottomLeftRadius: 30
  }
})