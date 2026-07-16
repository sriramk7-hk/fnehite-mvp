import { WealthCard } from "@/components/ui/wealth-card";
import { Badge, BadgeText } from "@/components/ui/badge";

export default function HomeCard({
  totalAssets = 0,
  totalMembers = 0,
  fundChanges = 0,
  percentage = 0,
  currentValue = 0,
  xirr = 0,
}: {
  totalAssets?: number;
  totalMembers?: number;
  fundChanges?: number;
  percentage?: number;
  currentValue?: number;
  xirr?: number;
}) {
  return (
    <WealthCard
      title="TOTAL FAMILY WEALTH"
      currentValue={currentValue}
      todayChange={fundChanges}
      todayPercent={percentage}
      totalInvested={totalAssets}
      xirr={xirr}
      rightSlot={
        <Badge size="md" variant="solid" action="muted" className="bg-white/20 rounded-full px-3">
          <BadgeText className="text-white text-xs font-bold">
            {totalMembers.toString().padStart(2, "0")} MEMBERS
          </BadgeText>
        </Badge>
      }
    />
  );
}
