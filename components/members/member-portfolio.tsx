import TouchableOpacityLink from "@/components/ui/touchableopacitylink";
import { View } from "react-native"
import { VStack } from "../ui/vstack";
import { router } from "expo-router";

export default function MemberPortfolio() {

  function handleNavigateSelectPortfolio() {
    router.push("/(investment)/select-portfolio")
  }

  return (
    <View>
      <VStack space="md">
        <TouchableOpacityLink text="Select Portfolio" onPress={() => handleNavigateSelectPortfolio()} />
      </VStack> 
    </View>
  );
}