import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container";
import { MemberGoalsDetail } from "@/components/goals/member-goals-list";
import { useRouter } from "expo-router";
import { SectionHeader } from '@/components/ui/section-header';

export default function MemberGoalsList() {
  const router = useRouter();

  const handleAddGoal = () => {
    router.push("/(goals)/add-member-goals");
  };

  return (
    <ScreenLayout
      className="flex-1"
      fixedHeader={<MemberInfoBadgeContainer />}
    >
      <VStack space="lg">
        <SectionHeader
          title="Goals"
          actionLabel="Add Goal"
          onAction={handleAddGoal}
        />
        <MemberGoalsDetail />
      </VStack>
    </ScreenLayout>
  );
}
