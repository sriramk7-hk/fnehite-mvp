import { ScrollView, ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import { ConfirmTransaction } from "@/components/transaction/confirm-transaction";

export default function SelectPortfolio() {

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScrollView className="flex-1">
          <VStack space="lg">
            <ScreenLayout>
              <ThemedText type="title" themed>Confirm Transaction</ThemedText>
              <VStack className="mt-4">
                <ConfirmTransaction />
              </VStack>
            </ScreenLayout>
          </VStack>
      </ScrollView>
    </ImageBackground>
  );
}