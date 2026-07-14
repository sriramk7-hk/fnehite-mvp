import { Pressable, StyleSheet } from "react-native";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import { Surface } from "@/components/ui/surface";
import { CircularProgress } from "@/components/ui/CircularProgress";
import constants from "@/constants/constants";
import { formatWithCommas } from "@/utils/util";
import { GOAL_STATUS, type GoalStatusValue } from "@/enums/member-portfolio";
import { GOAL_STATUS_BADGE, GOAL_STATUS_LABELS } from "@/constants/member-portfolio";
import { StatusPill } from "../activity/status-pill";

export type GoalCardData = {
	goalId: string;
	goalName: string;
	currentAmount: number;
	targetAmount: number;
	status: GoalStatusValue;
};

type Props = {
	goal: GoalCardData;
	onPress?: (goal: GoalCardData) => void;
};

export function GoalProgressCard({ goal, onPress }: Props) {
	const percent = goal.targetAmount > 0
		? Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100))
		: 0;
	const badge = GOAL_STATUS_BADGE[goal.status] ?? GOAL_STATUS_BADGE[GOAL_STATUS.ON_TRACK];
	const label = GOAL_STATUS_LABELS[goal.status] ?? "";

	return (
		<Pressable onPress={onPress ? () => onPress(goal) : undefined} disabled={!onPress}>
			<Surface style={styles.card}>
				<HStack className="items-center" space="md">
					<CircularProgress percent={percent} size={56} strokeWidth={6} noText />
					<VStack style={{ flex: 1 }} space="xs">
						<Text className="text-base font-bold text-slate-900">{goal.goalName}</Text>
						<Text className="text-xs text-slate-500">
							{constants.CURRENCY_SYMBOL}
							{formatWithCommas(goal.currentAmount)} of {constants.CURRENCY_SYMBOL}
							{formatWithCommas(goal.targetAmount)}
						</Text>
					</VStack>
					{label ? <StatusPill label={label} style={badge} /> : null}
				</HStack>
			</Surface>
		</Pressable>
	);
}

const styles = StyleSheet.create({
	card: {
		padding: 14,
	},
});
