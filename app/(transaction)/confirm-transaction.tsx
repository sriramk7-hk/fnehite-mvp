import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ConfirmTransaction } from "@/components/transaction/confirm-transaction";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container";

export default function SelectPortfolio() {
  return (
    <ScreenLayout
      className="pb-24"
      fixedHeader={<MemberInfoBadgeContainer noEdit />}
    >
      <VStack>
        <ConfirmTransaction />
      </VStack>
    </ScreenLayout>
  );
}
