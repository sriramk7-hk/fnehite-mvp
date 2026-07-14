import { StyleSheet } from "react-native";
import { Surface } from "@/components/ui/surface";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { NoData } from "@/components/ui/no-data";
import { ListSkeleton } from "@/components/ui/loader-skeleton";
import constants from "@/constants/constants";
import { formatWithCommas } from "@/utils/util";
import { FundListItem, type FundHolding } from "./fund-list-item";

type Props = {
	holdings: FundHolding[];
	isLoading?: boolean;
};

export function FullPortfolioList({ holdings, isLoading }: Props) {
	const total = holdings.reduce((acc, h) => acc + (h.currentValue ?? h.invested ?? 0), 0);

	return (
		<Surface style={styles.card}>
			<VStack space="md">
				<VStack space="xs">
					<Text className="text-lg font-bold text-slate-900">Full portfolio</Text>
					{!isLoading && holdings.length > 0 ? (
						<Text className="text-xs text-slate-500">
							{holdings.length} fund{holdings.length === 1 ? "" : "s"} · {constants.CURRENCY_SYMBOL}
							{formatWithCommas(total)}
						</Text>
					) : null}
				</VStack>
				{isLoading ? (
					<ListSkeleton />
				) : holdings.length === 0 ? (
					<NoData message="No holdings yet." />
				) : (
					<VStack space="sm">
						{holdings.map((holding, index) => (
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
