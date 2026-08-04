import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container";
import { AddMemberGoal } from "@/components/goals/add-member-goal";

export default function AddMemberGoalsPage() {
    return (
        <ScreenLayout
            className="flex-1"
            fixedHeader={<MemberInfoBadgeContainer />}
        >
            <VStack space="xl">
                <AddMemberGoal />
            </VStack>
        </ScreenLayout>
    );
}
