import { useMemo, useState } from "react";
import { ActivityIndicator, ImageBackground, Pressable, StyleSheet, View } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import { NoData } from "@/components/ui/no-data";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import TransactionStatusList, {
	type TransactionRow,
	type TransactionStatus,
} from "@/components/transaction/transaction-status-list";
import { useTransactionsStore } from "@/stores/transactions";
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
	const [active, setActive] = useState<TabKey>(constants.ALL);

	const counts = useMemo(() => {
		const c: Record<string, number> = {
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

	return (
		<ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
			<ScreenLayout className="pb-24" onEndReached={loadMore}>
				<VStack space="lg">
					<ThemedText type="title" themed>
						Transactions List
					</ThemedText>

					<HStack style={styles.tabRow} space="sm">
						{TABS.map((t) => {
							const isActive = active === t.key;
							return (
								<Pressable
									key={t.key}
									onPress={() => setActive(t.key)}
									style={[styles.tab, isActive ? { backgroundColor: ACCENT_COLORS.finhite_blue + "14" } : undefined]}
								>
									<Text style={[styles.tabLabel, isActive ? { color: ACCENT_COLORS.finhite_blue } : undefined]}>
										{t.label}
									</Text>
									{t.key !== constants.ALL ? (
										<Text style={styles.count}>{counts[t.key as string] || 0}</Text>
									) : null}
								</Pressable>
							);
						})}
					</HStack>

					{visible.length === 0 ? (
						<NoData message="No transactions yet." />
					) : (
						<View>
							<TransactionStatusList items={visible} />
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
		paddingVertical: 8,
	},
	tab: {
		paddingHorizontal: 12,
		paddingVertical: 8,
		borderRadius: 999,
		backgroundColor: "#F8FAFF",
		flexDirection: "row",
		alignItems: "center",
	},
	tabLabel: {
		fontSize: 14,
		fontWeight: "600",
		marginRight: 8,
	},
	count: {
		fontSize: 12,
		color: "#374151",
	},
});
