import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container";
import { EditMemberGoal } from "@/components/goals/edit-member-goal";

export default function EditMemberGoals() {
    return (
        <ScreenLayout
            className="flex-1"
            fixedHeader={<MemberInfoBadgeContainer />}
        >
            <VStack space="xl">
                <EditMemberGoal />
            </VStack>
        </ScreenLayout>
    );
}
