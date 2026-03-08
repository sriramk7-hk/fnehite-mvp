import { ScrollView, ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import { ConfirmTransaction } from "@/components/transaction/confirm-transaction";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container"

export default function SelectPortfolio() {

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScrollView className="flex-1">
          <VStack space="lg">
            <ScreenLayout>
              <MemberInfoBadgeContainer noEdit>
                <VStack>
                  <ConfirmTransaction />
                </VStack>
              </MemberInfoBadgeContainer>
            </ScreenLayout>
          </VStack>
      </ScrollView>
    </ImageBackground>
  );
}