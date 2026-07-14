import { ActivityIndicator, ImageBackground } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { GRADIENT_BACKGROUND_2 } from "@/constants/images";
import { ThemedText } from "@/components/themed-text";
import { NoData } from "@/components/ui/no-data";
import SIPCard, { type SIPOrder } from "@/components/sip/sip-card";
import { useSIPOrdersStore } from "@/stores/funds-store";
import { usePaginatedList } from "@/hooks/usePaginatedList";
import { ACCENT_COLORS } from "@/constants/theme";

export default function SipLists() {
	const sipLists = useSIPOrdersStore((state: any) => state.currentOrders) as SIPOrder[];

	const { visible, hasMore, loadMore } = usePaginatedList(sipLists || []);

	return (
		<ImageBackground source={GRADIENT_BACKGROUND_2} className="flex-1" resizeMode="cover">
			<ScreenLayout className="flex-1" onEndReached={loadMore}>
				<VStack space="md">
					<ThemedText type="title" themed>
						All SIPs
					</ThemedText>
					{visible.length === 0 ? (
						<NoData message="No SIPs yet." />
					) : (
						<VStack space="md">
							{visible.map((sip, idx) => (
								<SIPCard key={sip.id || idx} sipOrder={sip} />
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
