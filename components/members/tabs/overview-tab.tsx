import { VStack } from "@/components/ui/vstack";
import { MEMBER_TAB, type MemberTabValue } from "@/enums/member-portfolio";
import { MemberQuickActions } from "@/components/members/quick-actions/member-quick-actions";
import { TopHoldingsCard } from "@/components/members/holdings/top-holdings-card";
import { MemberActivityCard } from "@/components/members/activity/member-activity-card";
import type { MemberActionValue } from "@/enums/member-portfolio";
import type { FundHolding } from "@/components/members/holdings/fund-list-item";
import type { PendingOrder } from "@/components/order/order-card";
import type { SIPOrder } from "@/components/sip/sip-card";
import type { TransactionRow } from "@/components/transaction/transaction-status-list";

type Props = {
	holdings: FundHolding[];
	isHoldingsLoading: boolean;
	pendingOrders: PendingOrder[];
	sipOrders: SIPOrder[];
	transactions: TransactionRow[];
	onAction: (action: MemberActionValue) => void;
	onSelectTab: (tab: MemberTabValue) => void;
};

export function OverviewTab({
	holdings,
	isHoldingsLoading,
	pendingOrders,
	sipOrders,
	transactions,
	onAction,
	onSelectTab,
}: Props) {
	return (
		<VStack space="xl">
			<MemberQuickActions onAction={onAction} />
			<TopHoldingsCard
				holdings={holdings}
				isLoading={isHoldingsLoading}
				onViewAll={() => onSelectTab(MEMBER_TAB.PORTFOLIO)}
			/>
			<MemberActivityCard
				pendingOrders={pendingOrders}
				sipOrders={sipOrders}
				transactions={transactions}
			/>
		</VStack>
	);
}
