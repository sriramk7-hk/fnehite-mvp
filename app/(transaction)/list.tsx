import { useMemo, useState, useCallback } from "react";
import { ActivityIndicator, ImageBackground, Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import { NoData } from "@/components/ui/no-data";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import {
	GroupedTransactionList,
	type TransactionRow,
	type TransactionStatus,
} from "@/components/transaction/transaction-status-list";
import { useTransactionsStore } from "@/stores/transactions";
import { usePendingOrdersStore } from "@/stores/funds-store";
import { usePaginatedList } from "@/hooks/usePaginatedList";
import { TRANSACTION_STATUS } from "@/constants/transaction";
import constants from "@/constants/constants";
import { ACCENT_COLORS } from "@/constants/theme";

type TabKey = "all" | TransactionStatus;

const TABS: { key: TabKey; label: string }[] = [
	{ key: constants.ALL, label: "All" },
	{ key: TRANSACTION_STATUS.SUCCESS, label: "Completed" },
	{ key: TRANSACTION_STATUS.PENDING, label: "Pending" },
	{ key: TRANSACTION_STATUS.FAILED, label: "Failed" },
];

export default function TransactionsList() {
	const transactions = useTransactionsStore((state: any) => state.transactionsList) as TransactionRow[];
	const pendingOrders = usePendingOrdersStore((state: any) => state.currentOrders) as any[] | null;
	const [active, setActive] = useState<TabKey>(constants.ALL);
	const router = useRouter();

	const counts = useMemo(() => {
		const c: Record<string, number> = {
			all: (transactions || []).length,
			[TRANSACTION_STATUS.SUCCESS]: 0,
			[TRANSACTION_STATUS.FAILED]: 0,
			[TRANSACTION_STATUS.PENDING]: 0,
		};
		(transactions || []).forEach((t) => {
			const s = t.status ?? TRANSACTION_STATUS.PENDING;
			c[s] = (c[s] || 0) + 1;
		});
		return c;
	}, [transactions]);

	const filtered = useMemo(() => {
		if (!transactions) return [];
		if (active === constants.ALL) return transactions;
		return transactions.filter((t) => (t.status ?? TRANSACTION_STATUS.PENDING) === active);
	}, [active, transactions]);

	const { visible, hasMore, loadMore } = usePaginatedList(filtered);

	const findPendingMatch = useCallback(
		(row: TransactionRow) => (pendingOrders || []).find((o) => String(o?.id) === String(row.id)),
		[pendingOrders],
	);

	const canRetryFailed = useCallback(
		(row: TransactionRow) => Boolean(findPendingMatch(row)),
		[findPendingMatch],
	);

	const handleRetryFailed = useCallback(
		(row: TransactionRow) => {
			const match = findPendingMatch(row);
			if (!match) return;
			router.push({
				pathname: "/(payments)/confirm-payment",
				params: {
					orderId: match?.orderId,
					transactionId: match?.transactionId,
					investmentType: match?.investmentType,
					isRetry: "true",
					amount: match?.amount,
				},
			});
		},
		[findPendingMatch, router],
	);

	return (
		<ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
			<ScreenLayout className="pb-24" onEndReached={loadMore}>
				<VStack space="lg">
					<ThemedText type="title" themed>
						Transactions
					</ThemedText>

					<HStack style={styles.tabRow} space="sm">
						{TABS.map((t) => {
							const isActive = active === t.key;
							const count = counts[t.key as string] ?? 0;
							return (
								<Pressable
									key={t.key}
									onPress={() => setActive(t.key)}
									style={[
										styles.tab,
										isActive ? { backgroundColor: ACCENT_COLORS.finhite_blue } : undefined,
									]}
								>
									<Text
										style={[
											styles.tabLabel,
											isActive ? { color: "#fff" } : { color: "#0f172a" },
										]}
									>
										{t.label} {count}
									</Text>
								</Pressable>
							);
						})}
					</HStack>

					{visible.length === 0 ? (
						<NoData message="No transactions yet." />
					) : (
						<View>
							<GroupedTransactionList
								items={visible}
								onRetryFailed={handleRetryFailed}
								canRetryFailed={canRetryFailed}
							/>
							{hasMore ? (
								<ActivityIndicator color={ACCENT_COLORS.finhite_blue} style={{ paddingVertical: 12 }} />
							) : null}
						</View>
					)}
				</VStack>
			</ScreenLayout>
		</ImageBackground>
	);
}

const styles = StyleSheet.create({
	tabRow: {
		paddingVertical: 4,
		flexWrap: "wrap",
	},
	tab: {
		paddingHorizontal: 12,
		paddingVertical: 8,
		borderRadius: 999,
		backgroundColor: "#fff",
		borderWidth: 1,
		borderColor: "#E2E8F0",
	},
	tabLabel: {
		fontSize: 13,
		fontWeight: "600",
	},
});
