import { View } from "react-native";
import { Text } from "@/components/ui/text";
import type { BadgeStyle } from "@/constants/member-portfolio";

type Props = {
	label: string;
	style: BadgeStyle;
};

export function StatusPill({ label, style }: Props) {
	return (
		<View
			style={{
				paddingHorizontal: 8,
				paddingVertical: 3,
				borderRadius: 10,
				backgroundColor: style.bg,
				alignSelf: "flex-start",
			}}
		>
			<Text style={{ color: style.fg, fontSize: 11, fontWeight: "700" }}>{label}</Text>
		</View>
	);
}
