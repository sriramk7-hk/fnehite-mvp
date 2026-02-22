import { StyleSheet, View } from "react-native";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { DEFAULT_PROFILE_IMAGE } from "@/constants/images"
import { THEME_COLORS } from "@/constants/theme";
import { InitialAvatar } from "../ui/InitialsAvatar";
import constants from "@/constants/constants";
import BackgroundGradient from '@/components/ui/background-gradient';
import { formatWithCommas } from "@/utils/util"

const FUND_CHNAGES = "+45.3"
const PERCENTAGE = "12"

export default function MemberTotalAssets() {

  let is_fund_positive = FUND_CHNAGES.startsWith("+") ? true : false

  return (
    <VStack>
      <BackgroundGradient style={styles.containerStyle}>
        <VStack className="p-7">
          <VStack space="sm">
            <Text className="text-lg text-white">Current</Text>
            <Text className="text-5xl font-bold text-white">{constants.CURRENCY_SYMBOL} {formatWithCommas(126372978)}</Text>
            <Text className={`text-xl font-medium ${is_fund_positive ? "text-green-500" : "text-red-500"}`}>
              {FUND_CHNAGES} ({PERCENTAGE}%)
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
