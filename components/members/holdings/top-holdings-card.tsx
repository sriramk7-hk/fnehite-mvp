import { Pressable, StyleSheet } from "react-native";
import { HStack } from "@/components/ui/hstack";
import { Surface } from "@/components/ui/surface";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { NoData } from "@/components/ui/no-data";
import { ListSkeleton } from "@/components/ui/loader-skeleton";
import { TOP_HOLDINGS_PREVIEW_COUNT } from "@/constants/member-portfolio";
import { ACCENT_COLORS } from "@/constants/theme";
import { FundListItem, type FundHolding } from "./fund-list-item";

type Props = {
	holdings: FundHolding[];
	isLoading?: boolean;
	onViewAll: () => void;
};

export function TopHoldingsCard({ holdings, isLoading, onViewAll }: Props) {
	const previewHoldings = holdings.slice(0, TOP_HOLDINGS_PREVIEW_COUNT);

	return (
		<Surface style={styles.card}>
			<VStack space="md">
				<HStack className="items-center justify-between">
					<Text className="text-lg font-bold text-slate-900">Top holdings</Text>
					<Pressable onPress={onViewAll}>
						<Text style={{ color: ACCENT_COLORS.finhite_blue, fontWeight: "600" }}>
							Full portfolio ›
						</Text>
					</Pressable>
				</HStack>
				{isLoading ? (
					<ListSkeleton />
				) : previewHoldings.length === 0 ? (
					<NoData message="No holdings yet." />
				) : (
					<VStack space="sm">
						{previewHoldings.map((holding, index) => (
							<FundListItem key={holding.isin || index} holding={holding} index={index} />
						))}
					</VStack>
				)}
			</VStack>
		</Surface>
	);
}

const styles = StyleSheet.create({
	card: {
		padding: 16,
	},
});
