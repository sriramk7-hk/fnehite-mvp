import { ScrollView, ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container"
import MemberPortfolio from "@/components/members/member-portfolio";
import MemberTransaction from "@/components/members/member-transactions";
import MemberTotalAssets from "@/components/members/member-total-assets";

export default function SelectPortfolio() {

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScrollView className="flex-1">
          <ScreenLayout>
            <MemberInfoBadgeContainer>
              <VStack space="lg" >
                <MemberTotalAssets />
                <MemberPortfolio />
                <MemberTransaction />
              </VStack>
            </MemberInfoBadgeContainer>
          </ScreenLayout>
      </ScrollView>
    </ImageBackground>
  );
}