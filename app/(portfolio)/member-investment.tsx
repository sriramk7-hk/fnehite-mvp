import { useEffect } from "react";
import { ImageBackground } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import MemberInfoBadgeContainer from "@/components/members/member-info-badge-container";
import MemberWealthSummary from "@/components/members/member-wealth-summary";
import { MemberPortfolioTabs } from "@/components/members/member-portfolio-tabs";
import { getHoldingsOfInvestor, holdingsKey } from "@/api/holdings";
import { getTransactionsOfInvestor, transactionsKey } from "@/api/transactions";
import { fundKeys, getPendngOrdersForInvestor, getSIPsForInvestor } from "@/api/fund";
import { useMembersStore } from "@/stores/membersStore";
import { useHoldingsStore, useTransactionsStore } from "@/stores/transactions";
import { usePendingOrdersStore, useSIPOrdersStore } from "@/stores/funds-store";

export default function MemberInvestmentPage() {
	const currentMember = useMembersStore((state) => state.currentMember);
	const setTransactions = useTransactionsStore((state: any) => state.setTransactionsList);
	const setHoldings = useHoldingsStore((state: any) => state.setHoldingsList);
	const setSIPOrders = useSIPOrdersStore((state: any) => state.setCurrentOrders);
	const setPendingOrders = usePendingOrdersStore((state: any) => state.setCurrentOrders);

	const memberId = currentMember?.id || "";

	const { data: holdingsData, isLoading: isHoldingsLoading } = useQuery({
		queryKey: holdingsKey.holdings,
		queryFn: () => getHoldingsOfInvestor(memberId),
		enabled: !!memberId,
	});

	const { data: transactionsData } = useQuery({
		queryKey: transactionsKey.transactions,
		queryFn: () => getTransactionsOfInvestor(memberId),
		enabled: !!memberId,
	});

	const { data: sipData } = useQuery({
		queryKey: fundKeys.sipLists,
		queryFn: () => getSIPsForInvestor(memberId),
		enabled: !!memberId,
	});

	const { data: pendingOrdersData } = useQuery({
		queryKey: fundKeys.pendingOrders,
		queryFn: () => getPendngOrdersForInvestor(memberId),
		enabled: !!memberId,
	});

	useEffect(() => {
		if (pendingOrdersData?.orders) setPendingOrders(pendingOrdersData.orders);
	}, [pendingOrdersData, setPendingOrders]);

	useEffect(() => {
		if (!transactionsData?.transactions) return;
		setTransactions(
			transactionsData.transactions.map((tx: any, idx: number) => ({
				id: idx + 1,
				title: tx.fund || "Unknown Fund",
				subtitle: `${tx.orderType} | ${tx.paymentMethod}`,
				amount: tx.amount || 0,
				date: tx.date,
				status: tx.status,
				isBuy: tx.isBuy,
			})),
		);
	}, [transactionsData, setTransactions]);

	useEffect(() => {
		if (holdingsData?.holdings) setHoldings(holdingsData.holdings);
	}, [holdingsData, setHoldings]);

	useEffect(() => {
		if (sipData?.sipOrders) setSIPOrders(sipData.sipOrders);
	}, [sipData, setSIPOrders]);

	const transactions = useTransactionsStore((state: any) => state.transactionsList) || [];

	return (
		<ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
			<ScreenLayout className="flex-1" fixedHeader={<MemberInfoBadgeContainer />}>
				<VStack space="xl">
					<MemberWealthSummary />
					<MemberPortfolioTabs
						holdings={holdingsData?.holdings || []}
						isHoldingsLoading={isHoldingsLoading}
						pendingOrders={pendingOrdersData?.orders || []}
						sipOrders={sipData?.sipOrders || []}
						transactions={transactions}
					/>
				</VStack>
			</ScreenLayout>
		</ImageBackground>
	);
}
