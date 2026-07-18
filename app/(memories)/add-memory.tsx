import { ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container"
import { AddMemoryForm } from "@/components/memories/add-memory-form"
import { useLocalSearchParams } from "expo-router";
import type { MemoryInvestmentType } from "@/enums/memory";

export default function AddMemoryPage() {
    const params = useLocalSearchParams();
    const goalId = params.goalId as string | undefined;
    const orderId = params.orderId as string | undefined;
    const investmentType = params.investmentType as MemoryInvestmentType | undefined;

    return (
        <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
            <ScreenLayout
        className="flex-1"
        fixedHeader={<MemberInfoBadgeContainer />}
      >
        <VStack space="xl">
          <AddMemoryForm
            initialGoalId={goalId}
            initialOrderId={orderId}
            initialInvestmentType={investmentType}
          />
        </VStack>
      </ScreenLayout>
        </ImageBackground>
    );
}
