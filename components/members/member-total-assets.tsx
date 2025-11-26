import { StyleSheet, View } from "react-native";
import { Text } from "@/components/ui/text";
import { VStack } from "../ui/vstack";
import { Image } from "../ui/image";
import { DEFAULT_PROFILE_IMAGE } from "@/constants/images"
import { THEME_COLORS, backgroundDefaultColorTouchableOpacity } from "@/constants/theme";
import { InitialAvatar } from "../ui/InitialsAvatar";
import constants from "@/constants/constants";

interface TotalAssetsProps {
  userName?: string,
  imgUrl?: string;
  amount?: string;
}

export default function MemberTotalAssets({ imgUrl, amount="N/A", userName="None" }: TotalAssetsProps) {
  return (
    <VStack className="items-center space-y-4">
      <View>
        {
          imgUrl ?
            <Image style={[styles.imageContainer, styles.imageStyle, styles.borderColorStyle]} alt="user-image" source={{ uri: imgUrl }} />
          : <InitialAvatar defaultColor={true} style={[styles.borderColorStyle]} size={150} name={userName} />
        }
      </View>
      <View style={[styles.borderColorStyle, styles.amountContainer]}>
        <Text style={styles.amountStyle}>
          {constants.CURRENCY_SYMBOL}{amount}
        </Text>
      </View>
    </VStack>
  );
}

const styles = StyleSheet.create({
  amountStyle: { color: THEME_COLORS[500], fontSize: 20, fontWeight: "bold" },
  amountContainer: {
    marginTop: -12,
    backgroundColor: THEME_COLORS[50],
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 24,
    shadowColor: THEME_COLORS[300],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
  },
  borderColorStyle: {
    borderWidth: 2,
    borderColor: THEME_COLORS[300],
  },
  imageStyle: {
    backgroundColor: backgroundDefaultColorTouchableOpacity,
    shadowColor: THEME_COLORS[300],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  imageContainer: {
    width: 150,
    height: 150,
    borderRadius: 80,
    alignItems: "center",
    justifyContent: "center"
  }
})
