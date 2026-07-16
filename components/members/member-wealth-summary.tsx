import { WealthCard } from "@/components/ui/wealth-card";
import { useMembersStore } from "@/stores";

export default function MemberWealthSummary() {
  const currentMember = useMembersStore((state) => state.currentMember);

  return (
    <WealthCard
      title="CURRENT MEMBER WEALTH"
      currentValue={currentMember?.currentValue || 0}
      todayChange={currentMember?.change || 0}
      todayPercent={currentMember?.percentChange || 0}
      totalInvested={currentMember?.investedAmount || 0}
      xirr={currentMember?.xirr || 0}
    />
  );
}
