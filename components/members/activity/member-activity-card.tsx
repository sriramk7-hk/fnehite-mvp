import { useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import TabBar from "@/components/ui/tab-bar";
import { Surface } from "@/components/ui/surface";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { NoData } from "@/components/ui/no-data";
import { ACTIVITY_TAB, type ActivityTabValue } from "@/enums/member-portfolio";
import { ACTIVITY_PREVIEW_COUNT, ACTIVITY_TAB_ITEMS } from "@/constants/member-portfolio";
import { ACCENT_COLORS } from "@/constants/theme";
import type { PendingOrder } from "@/components/order/order-card";
import type { SIPOrder } from "@/components/sip/sip-card";
import type { TransactionRow } from "@/components/transaction/transaction-status-list";
import { PendingActivityRow } from "./pending-activity-row";
import { SipActivityRow } from "./sip-activity-row";
import { TransactionActivityRow } from "./transaction-activity-row";

type Props = {
	pendingOrders: PendingOrder[];
	sipOrders: SIPOrder[];
	transactions: TransactionRow[];
};

const VIEW_ALL_ROUTES: Record<ActivityTabValue, string> = {
	[ACTIVITY_TAB.PENDING]: "/(orders)/pending-orders-list",
	[ACTIVITY_TAB.SIPS]: "/(orders)/(sip)/sip-list",
	[ACTIVITY_TAB.TRANSACTIONS]: "/(transaction)/list",
};

export function MemberActivityCard({ pendingOrders, sipOrders, transactions }: Props) {
	const router = useRouter();
	const [tab, setTab] = useState<ActivityTabValue>(ACTIVITY_TAB.PENDING);

	const goViewAll = () => router.push(VIEW_ALL_ROUTES[tab] as any);

	const previewPending = pendingOrders.slice(0, ACTIVITY_PREVIEW_COUNT);
	const previewSips = sipOrders.slice(0, ACTIVITY_PREVIEW_COUNT);
	const previewTransactions = transactions.slice(0, ACTIVITY_PREVIEW_COUNT);

	return (
		<Surface style={styles.card}>
			<VStack space="md">
				<HStack className="items-center justify-between">
					<Text className="text-lg font-bold text-slate-900">Activity</Text>
					<Pressable onPress={goViewAll}>
						<Text style={{ color: ACCENT_COLORS.finhite_blue, fontWeight: "600" }}>View all ›</Text>
					</Pressable>
				</HStack>

				<TabBar
					tabs={ACTIVITY_TAB_ITEMS}
					selectedValue={tab}
					onSelect={(v) => setTab(v as ActivityTabValue)}
				/>

				{tab === ACTIVITY_TAB.PENDING && (
					<ActivityList
						items={previewPending}
						emptyMessage="No pending orders."
						renderItem={(item, idx) => (
							<PendingActivityRow key={item.id || idx} order={item} onPress={goViewAll} />
						)}
					/>
				)}

				{tab === ACTIVITY_TAB.SIPS && (
					<ActivityList
						items={previewSips}
						emptyMessage="No SIPs yet."
						renderItem={(item, idx) => (
							<SipActivityRow key={item.id || idx} sipOrder={item} onPress={goViewAll} />
						)}
					/>
				)}

				{tab === ACTIVITY_TAB.TRANSACTIONS && (
					<ActivityList
						items={previewTransactions}
						emptyMessage="No transactions yet."
						renderItem={(item, idx) => (
							<TransactionActivityRow
								key={item.id || idx}
								transaction={item}
								onPress={goViewAll}
							/>
						)}
					/>
				)}
			</VStack>
		</Surface>
	);
}

function ActivityList<T>({
	items,
	emptyMessage,
	renderItem,
}: {
	items: T[];
	emptyMessage: string;
	renderItem: (item: T, index: number) => React.ReactNode;
}) {
	if (!items || items.length === 0) {
		return <NoData message={emptyMessage} />;
	}
	return <VStack space="xs">{items.map((item, index) => renderItem(item, index))}</VStack>;
}

const styles = StyleSheet.create({
	card: {
		padding: 16,
	},
});
