import { ActivityIndicator, ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import { ThemedText } from "@/components/themed-text";
import { NoData } from "@/components/ui/no-data";
import { PendingOrderCard, type PendingOrder } from "@/components/order/order-card";
import { usePendingOrdersStore } from "@/stores/funds-store";
import { usePaginatedList } from "@/hooks/usePaginatedList";
import { ACCENT_COLORS } from "@/constants/theme";

export default function OrdersList() {
	const orders = usePendingOrdersStore((state: any) => state.currentOrders) as PendingOrder[];

	const { visible, hasMore, loadMore } = usePaginatedList(orders || []);

	return (
		<ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
			<ScreenLayout className="flex-1" onEndReached={loadMore}>
				<VStack space="md">
					<ThemedText type="title" themed>
						All Pending Orders
					</ThemedText>
					{visible.length === 0 ? (
						<NoData message="No pending orders." />
					) : (
						<VStack space="md">
							{visible.map((order) => (
								<PendingOrderCard key={order.id} order={order} />
							))}
							{hasMore ? (
								<ActivityIndicator color={ACCENT_COLORS.finhite_blue} style={{ paddingVertical: 12 }} />
							) : null}
						</VStack>
					)}
				</VStack>
			</ScreenLayout>
		</ImageBackground>
	);
}
