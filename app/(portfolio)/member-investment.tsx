import { ScrollView, ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container"
import MemberFundAllocation from "@/components/members/member-funds-allocation";
import MemberTransaction from "@/components/members/member-transactions";
import MemberTotalAssets from "@/components/members/member-total-assets";
import MemberActions from "@/components/members/member-actions"
import { MemberGoalsList } from "@/components/goals/member-goals-list"
import constants from "@/constants/constants"
import { router } from "expo-router";

export default function SelectPortfolio() {

  const handleNavigateInvestment = () => {
    router.push("/(investment)/select-fund")
  }

  const handleAction = (actionType: string) => {

    switch (actionType) {
      case constants.MEMBER_ACTIONS.ACTION_A:
        handleNavigateInvestment();
        break;
      case constants.MEMBER_ACTIONS.ACTION_B:

        break;
      case constants.MEMBER_ACTIONS.ACTION_C:

        break;
      case constants.MEMBER_ACTIONS.ACTION_D:

        break;
      default:
        break;
    }
  }

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScreenLayout className="flex-1">
        <MemberInfoBadgeContainer>
          <VStack space="xl" >
            <MemberTotalAssets />
            <VStack space="4xl">
              <MemberActions onAction={handleAction} />
              <MemberFundAllocation />
            </VStack>
            <MemberGoalsList />
            <MemberTransaction />
          </VStack>
        </MemberInfoBadgeContainer>
      </ScreenLayout>
    </ImageBackground>
  );
}