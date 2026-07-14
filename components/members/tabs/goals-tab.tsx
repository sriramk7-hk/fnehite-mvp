import { useMemo } from "react";
import { Pressable } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { Text } from "@/components/ui/text";
import { NoData } from "@/components/ui/no-data";
import { ListSkeleton } from "@/components/ui/loader-skeleton";
import { fetchGoals, goalKeys } from "@/api/goals";
import { useMembersStore } from "@/stores/membersStore";
import { GOAL_STATUS, type GoalStatusValue } from "@/enums/member-portfolio";
import { GOALS_PREVIEW_COUNT } from "@/constants/member-portfolio";
import { ACCENT_COLORS } from "@/constants/theme";
import {
	GoalProgressCard,
	type GoalCardData,
} from "@/components/members/goals/goal-progress-card";

export function GoalsTab() {
	const router = useRouter();
	const currentMember = useMembersStore((s) => s.currentMember);

	const { data: goalsResp, isLoading } = useQuery({
		queryKey: goalKeys.investorGoals(currentMember?.id || ""),
		queryFn: () => fetchGoals(currentMember?.id || ""),
		enabled: !!currentMember?.id,
	});

	const goals: GoalCardData[] = useMemo(() => {
		const raw = goalsResp?.goals || [];
		return raw.map((g: any) => ({
			goalId: g.goalId,
			goalName: g.goalName,
			currentAmount: g.currentAmount ?? 0,
			targetAmount: g.targetAmount ?? 0,
			status: mapStatus(g),
		}));
	}, [goalsResp]);

	const previewGoals = goals.slice(0, GOALS_PREVIEW_COUNT);

	const handlePress = (goal: GoalCardData) => {
		router.push({ pathname: "/(goals)/edit-member-goals", params: { id: goal.goalId } });
	};

	const handleAddGoal = () => router.push("/(goals)/add-member-goals");
	const handleViewAll = () => router.push("/(goals)/member-goals-list");

	return (
		<VStack space="md">
			<HStack className="items-center justify-between">
				<Text className="text-lg font-bold text-slate-900">Goals</Text>
				<HStack space="lg" className="items-center">
					<Pressable onPress={handleAddGoal}>
						<Text style={{ color: ACCENT_COLORS.finhite_blue, fontWeight: "600" }}>+ Add</Text>
					</Pressable>
					<Pressable onPress={handleViewAll}>
						<Text style={{ color: ACCENT_COLORS.finhite_blue, fontWeight: "600" }}>View all ›</Text>
					</Pressable>
				</HStack>
			</HStack>

			{isLoading ? (
				<ListSkeleton />
			) : previewGoals.length === 0 ? (
				<NoData message="No goals yet." />
			) : (
				<VStack space="md">
					{previewGoals.map((goal) => (
						<GoalProgressCard key={goal.goalId} goal={goal} onPress={handlePress} />
					))}
				</VStack>
			)}
		</VStack>
	);
}

function mapStatus(goal: any): GoalStatusValue {
	if (goal.isAchieved) return GOAL_STATUS.ACHIEVED;
	if (goal.isOverdue) return GOAL_STATUS.OVERDUE;
	if (goal.isCancelled) return GOAL_STATUS.CANCELLED;
	const percent = goal.targetAmount > 0 ? goal.currentAmount / goal.targetAmount : 0;
	if (percent < 0.25) return GOAL_STATUS.BEHIND;
	return GOAL_STATUS.ON_TRACK;
}
