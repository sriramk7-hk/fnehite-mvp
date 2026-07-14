import { useState } from "react";
import { StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import TabBar from "@/components/ui/tab-bar";
import { VStack } from "@/components/ui/vstack";
import {
	MEMBER_ACTION,
	MEMBER_TAB,
	type MemberActionValue,
	type MemberTabValue,
} from "@/enums/member-portfolio";
import { MEMBER_TAB_ITEMS } from "@/constants/member-portfolio";
import { OverviewTab } from "./tabs/overview-tab";
import { PortfolioTab } from "./tabs/portfolio-tab";
import { GoalsTab } from "./tabs/goals-tab";
import { MemoriesTab } from "./tabs/memories-tab";
import type { FundHolding } from "./holdings/fund-list-item";
import type { PendingOrder } from "@/components/order/order-card";
import type { SIPOrder } from "@/components/sip/sip-card";
import type { TransactionRow } from "@/components/transaction/transaction-status-list";

type Props = {
	holdings: FundHolding[];
	isHoldingsLoading: boolean;
	pendingOrders: PendingOrder[];
	sipOrders: SIPOrder[];
	transactions: TransactionRow[];
};

export function MemberPortfolioTabs({
	holdings,
	isHoldingsLoading,
	pendingOrders,
	sipOrders,
	transactions,
}: Props) {
	const router = useRouter();
	const [tab, setTab] = useState<MemberTabValue>(MEMBER_TAB.OVERVIEW);

	const handleAction = (action: MemberActionValue) => {
		switch (action) {
			case MEMBER_ACTION.ADD_INVESTMENT:
				router.push("/(investment)/select-fund");
				break;
			case MEMBER_ACTION.ADD_GOALS:
				router.push("/(goals)/add-member-goals");
				break;
			case MEMBER_ACTION.ADD_MEMORIES:
				router.push("/(memories)/add-memory");
				break;
			case MEMBER_ACTION.GIFT_FUNDS:
				break;
		}
	};

	return (
		<VStack space="xl">
			<VStack style={styles.tabBarWrap}>
				<TabBar
					tabs={MEMBER_TAB_ITEMS}
					selectedValue={tab}
					onSelect={(v) => setTab(v as MemberTabValue)}
				/>
			</VStack>

			{tab === MEMBER_TAB.OVERVIEW && (
				<OverviewTab
					holdings={holdings}
					isHoldingsLoading={isHoldingsLoading}
					pendingOrders={pendingOrders}
					sipOrders={sipOrders}
					transactions={transactions}
					onAction={handleAction}
					onSelectTab={setTab}
				/>
			)}
			{tab === MEMBER_TAB.PORTFOLIO && (
				<PortfolioTab holdings={holdings} isLoading={isHoldingsLoading} />
			)}
			{tab === MEMBER_TAB.GOALS && <GoalsTab />}
			{tab === MEMBER_TAB.MEMORIES && <MemoriesTab />}
		</VStack>
	);
}

const styles = StyleSheet.create({
	tabBarWrap: {
		paddingHorizontal: 0,
	},
});
