import { ScrollView, ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";

export default function SelectPortfolio() {

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScrollView className="flex-1">
          <ScreenLayout>
            <VStack space="lg">
              
              
            </VStack>
          </ScreenLayout>
      </ScrollView>
    </ImageBackground>
  );
}