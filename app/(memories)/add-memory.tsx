import { ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container"
import { AddMemoryForm } from "@/components/memories/add-memory-form"
import { useLocalSearchParams } from "expo-router";

export default function AddMemoryPage() {
    const params = useLocalSearchParams();
    const goalId = params.goalId as string | undefined;

    return (
        <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
            <ScreenLayout className="flex-1">
                <MemberInfoBadgeContainer>
                    <VStack space="xl">
                        <AddMemoryForm initialGoalId={goalId} />
                    </VStack>
                </MemberInfoBadgeContainer>
            </ScreenLayout>
        </ImageBackground>
    );
}
