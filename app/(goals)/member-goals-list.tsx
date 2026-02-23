import { ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container"
import { MemberGoalsDetail } from "@/components/goals/member-goals-list"

export default function MemberGoalsList() {

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScreenLayout className="flex-1">
        <MemberInfoBadgeContainer>
          <VStack space="xl" >
            <MemberGoalsDetail />
          </VStack>
        </MemberInfoBadgeContainer>
      </ScreenLayout>
    </ImageBackground>
  );
}