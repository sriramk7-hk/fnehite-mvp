import { WealthCardV2 } from "@/components/ui/wealth-card-v2";
import { useMembersStore } from "@/stores";

export default function MemberWealthSummary() {
  const currentMember = useMembersStore((state) => state.currentMember);

  return (
    <WealthCardV2
      title="CURRENT MEMBER WEALTH"
      currentValue={currentMember?.currentValue || 0}
      todayChange={currentMember?.change || 0}
      todayPercent={currentMember?.percentChange || 0}
      totalInvested={currentMember?.investedAmount || 0}
      xirr={currentMember?.xirr || 0}
    />
  );
}
