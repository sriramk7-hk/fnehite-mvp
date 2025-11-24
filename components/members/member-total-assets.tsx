import { StyleSheet, View } from "react-native";
import { Text } from "@/components/ui/text";
import { VStack } from "../ui/vstack";
import { Image } from "../ui/image";
import { DEFAULT_PROFILE_IMAGE } from "@/constants/images"
import { cyanColors, backgroundDefaultColorTouchableOpacity } from "@/constants/theme";

interface TotalAssetsProps {
  imgUrl?: string;
  amount: string;
}

export default function TotalAssets({ imgUrl = DEFAULT_PROFILE_IMAGE, amount }: TotalAssetsProps) {
  return (
    <VStack className="items-center space-y-4">
      <View >
        <Image style={styles.imageContainer} alt="user-image" source={{ uri: imgUrl }} />
      </View>
      <View style={styles.amountContainer}>
        <Text style={styles.amountStyle}>
          {amount}
        </Text>
      </View>
    </VStack>
  );
}

const styles = StyleSheet.create({
  amountStyle: { color: cyanColors[500], fontSize: 20, fontWeight: "bold" },
  amountContainer: {
    marginTop: -14,
    backgroundColor: cyanColors[50],
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 24,
    shadowColor: cyanColors[300],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 6,
  },
  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: 80,
    borderWidth: 2,
    borderColor: cyanColors[300],
    backgroundColor: backgroundDefaultColorTouchableOpacity,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: cyanColors[300],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  }
})
