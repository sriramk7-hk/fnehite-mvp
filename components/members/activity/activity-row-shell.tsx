import { Pressable, StyleSheet, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import constants from "@/constants/constants";
import { formatWithCommas } from "@/utils/util";
import type { BadgeStyle } from "@/constants/member-portfolio";
import { StatusPill } from "./status-pill";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

type Props = {
	icon: IconName;
	iconBg: string;
	iconColor: string;
	title: string;
	subtitle: string;
	amount: number;
	statusLabel: string;
	statusStyle: BadgeStyle;
	amountColor?: string;
	amountPrefix?: string;
	onPress?: () => void;
};

export function ActivityRowShell({
	icon,
	iconBg,
	iconColor,
	title,
	subtitle,
	amount,
	statusLabel,
	statusStyle,
	amountColor = "#0f172a",
	amountPrefix = "",
	onPress,
}: Props) {
	return (
		<Pressable onPress={onPress} disabled={!onPress}>
			<HStack style={styles.row} space="md">
				<View style={[styles.iconWrap, { backgroundColor: iconBg }]}>
					<MaterialCommunityIcons name={icon} size={20} color={iconColor} />
				</View>
				<VStack style={{ flex: 1 }} space="xs">
					<Text className="text-sm font-semibold text-slate-900" numberOfLines={1}>
						{title}
					</Text>
					<Text className="text-xs text-slate-500" numberOfLines={1}>
						{subtitle}
					</Text>
				</VStack>
				<VStack className="items-end" space="xs">
					<Text style={{ fontSize: 14, fontWeight: "700", color: amountColor }}>
						{amountPrefix}
						{constants.CURRENCY_SYMBOL}
						{formatWithCommas(amount)}
					</Text>
					<StatusPill label={statusLabel} style={statusStyle} />
				</VStack>
			</HStack>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	row: {
		alignItems: "center",
		paddingVertical: 10,
	},
	iconWrap: {
		width: 36,
		height: 36,
		borderRadius: 18,
		alignItems: "center",
		justifyContent: "center",
	},
});
