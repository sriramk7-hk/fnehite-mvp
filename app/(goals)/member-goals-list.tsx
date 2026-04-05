import { ImageBackground, Pressable, StyleSheet } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container"
import { MemberGoalsDetail } from "@/components/goals/member-goals-list"
import { useRouter } from "expo-router";
import { SectionHeader } from '@/components/ui/section-header';

export default function MemberGoalsList() {

  const router = useRouter()

  const handleAddGoal = () => {
    router.push("/(goals)/add-member-goals")
  }

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
      <ScreenLayout className="flex-1">
        <MemberInfoBadgeContainer>
          <VStack space="lg" >
            <SectionHeader
              title="Goals"
              actionLabel="Add Goal"
              onAction={handleAddGoal}
            />
            <MemberGoalsDetail />
          </VStack>
        </MemberInfoBadgeContainer>
      </ScreenLayout>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fab: {
    marginBottom: 20
  },
});