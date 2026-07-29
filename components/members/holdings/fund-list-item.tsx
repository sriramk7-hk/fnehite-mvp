import { StyleSheet, View } from "react-native";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import constants from "@/constants/constants";
import { ACCENT_COLORS } from "@/constants/theme";
import { FUND_ACCENT_COLORS } from "@/constants/member-portfolio";
import { formatWithCommas } from "@/utils/util";

export type FundHolding = {
	fund?: string;
	isin?: string;
	amcLogo?: string;
	category?: string;
	subCategory?: string;
	invested?: number;
	currentValue?: number;
	allocationPercentage?: number;
	percentageChange?: number;
	xirr?: number;
	folioNumber?: string;
	totalUnits?: number;
	averageNav?: number;
};

type Props = {
	holding: FundHolding;
	index: number;
};

export function FundListItem({ holding, index }: Props) {
	const accent = FUND_ACCENT_COLORS[index % FUND_ACCENT_COLORS.length];
	const changeColor = (holding.percentageChange ?? 0) >= 0 ? ACCENT_COLORS.finhite_green : ACCENT_COLORS.finhite_red;
	const value = holding.currentValue ?? holding.invested ?? 0;
	const categoryLabel = holding.category && holding.subCategory
		? `${capitalize(holding.category)} · ${capitalize(holding.subCategory)}`
		: capitalize(holding.category || "");
	const xirrValue = holding.xirr ?? holding.allocationPercentage ?? 0;

	return (
		<HStack style={styles.row}>
			<View style={[styles.accent, { backgroundColor: accent }]} />
			<VStack style={{ flex: 1 }} space="xs">
				<Text className="text-sm font-semibold text-slate-900" numberOfLines={1}>
					{holding.fund || holding.isin || "Unknown Fund"}
				</Text>
				{categoryLabel ? (
					<Text className="text-xs text-slate-500">{categoryLabel}</Text>
				) : null}
			</VStack>
			<VStack className="items-end" space="xs">
				<Text className="text-sm font-bold text-slate-900">
					{constants.CURRENCY_SYMBOL}
					{formatWithCommas(value)}
				</Text>
				<HStack space="xs" className="items-center">
					<View style={[styles.pill, { backgroundColor: `${changeColor}22` }]}>
						<Text style={{ color: changeColor, fontSize: 11, fontWeight: "700" }}>
							{xirrValue.toFixed(1)}%
						</Text>
					</View>
					<Text style={{ color: changeColor, fontSize: 11, fontWeight: "600" }}>
						{(holding.percentageChange ?? 0) >= 0 ? "+" : ""}
						{(holding.percentageChange ?? 0).toFixed(1)}%
					</Text>
				</HStack>
			</VStack>
		</HStack>
	);
}

function capitalize(input: string) {
	if (!input) return "";
	return input
		.split("_")
		.map((s) => s.charAt(0).toUpperCase() + s.slice(1))
		.join(" ");
}

const styles = StyleSheet.create({
	row: {
		alignItems: "center",
		gap: 12,
		paddingVertical: 12,
		paddingHorizontal: 12,
		backgroundColor: "#F8FAFC",
		borderRadius: 12,
	},
	accent: {
		width: 4,
		alignSelf: "stretch",
		borderRadius: 2,
	},
	pill: {
		paddingHorizontal: 6,
		paddingVertical: 2,
		borderRadius: 6,
	},
});
