import { ScrollView, ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import PortfolioList from "@/components/portfolio/portfolio-list"
import { ThemedText } from "@/components/themed-text";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";

export default function SelectPortfolio() {

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScrollView className="flex-1">
          <ScreenLayout>
            <VStack space="lg">
              <ThemedText type="title" themed>Premade Portfolio</ThemedText>
              <PortfolioList />
            </VStack>
          </ScreenLayout>
      </ScrollView>
    </ImageBackground>
  );
}