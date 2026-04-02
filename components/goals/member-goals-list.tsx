import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Surface } from '@/components/ui/surface';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import TouchableOpacityLink from '@/components/ui/touchableopacitylink';
import constants from "@/constants/constants";
import { useRouter } from "expo-router";
import { CircularProgress } from '@/components/ui/CircularProgress';
import { useQuery } from '@tanstack/react-query';
import { fetchGoals, goalKeys } from '@/api/goals';
import { useMembersStore } from '@/stores/membersStore';
import { ListSkeleton } from '@/components/ui/loader-skeleton';
import { ProgressBar } from '@/components/ui/progress-bar';
import { NoData } from '@/components/ui/no-data';

const getCategoryIcon = (category: string) => {
	switch (category) {
		case 'education': return '🎓';
		case 'vehicle': return '🚗';
		case 'home': return '🏠';
		case 'gadgets': return '🎮';
		case 'vacation': return '🏖️';
		default: return '⭐';
	}
}

export function MemberGoalsList() {
	const router = useRouter()
	const currentMember = useMembersStore(s => s.currentMember);

	const { data: goalsResp, isLoading } = useQuery({
		queryKey: goalKeys.investorGoals(currentMember?.id || ''),
		queryFn: () => fetchGoals(currentMember?.id || ''),
		enabled: !!currentMember?.id,
	});

	const handleViewAllGoals = () => {
		router.push("/(goals)/member-goals-list")
	};

	const goals = goalsResp?.goals || [];

	return (
		<Surface style={styles.card}>
			<VStack space="md">
				<HStack style={styles.headerRow}>
					<Text style={styles.header}>Goals</Text>
					<TouchableOpacityLink badge text="View All" onPress={handleViewAllGoals} />
				</HStack>
				{isLoading ? (
					<ListSkeleton />
				) : goals.slice(0, 1).map((goal: any) => {
					const percent = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100)) || 0;
					return (
						<HStack className='items-center' key={goal._id}>
							<HStack className="w-1/2 flex-1 items-center" space="sm">
								<Text style={styles.goalIcon}>{getCategoryIcon(goal.goalCategory)}</Text>
								<Text style={styles.goalName}>{goal.goalName}</Text>
							</HStack>
							<VStack className="w-1/2 items-end" space="sm">
								<ProgressBar width={100} percent={percent} />
							</VStack>
						</HStack>
					);
				})}
			</VStack>
		</Surface>
	);
}

// Detailed Goals Component
export function MemberGoalsDetail() {
	const router = useRouter()
	const currentMember = useMembersStore(s => s.currentMember);

	const { data: goalsResp, isLoading } = useQuery({
		queryKey: goalKeys.investorGoals(currentMember?.id || ''),
		queryFn: () => fetchGoals(currentMember?.id || ''),
		enabled: !!currentMember?.id,
	});

	const handleEditGoal = (goalId: string) => {
		console.log(goalId)
		router.push({ pathname: "/(goals)/edit-member-goals", params: { id: goalId } })
	}

	const goals = goalsResp?.goals || [];

	return (
		<VStack space="lg">
			{isLoading ? (
				<ListSkeleton />
			) : goals.length === 0 ? (
				<NoData message="No Goals Found" />
			) : goals.map((goal: any) => {
				const percent = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100)) || 0;

				// Calculate time left
				const targetDate = new Date(goal.targetDate);
				const now = new Date();
				const diffTime = Math.abs(targetDate.getTime() - now.getTime());
				const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
				const diffYears = Math.floor(diffDays / 365);
				const diffMonths = Math.floor((diffDays % 365) / 30);
				let timeLeftText = '';
				if (targetDate < now) timeLeftText = 'Target date passed';
				else if (diffYears > 0) timeLeftText = `${diffYears} Yr ${diffMonths} Mo left`;
				else if (diffMonths > 0) timeLeftText = `${diffMonths} Mo left`;
				else timeLeftText = `${diffDays} Days left`;

				return (
					<Pressable key={goal._id} onPress={() => handleEditGoal(goal.goalId)}>
						<VStack space="md" style={detailStyles.goalCard}>
							<HStack style={detailStyles.goalCardBody}>
								<VStack space="sm">
									<HStack space="md" className="items-center">
										<Text className='text-2xl'>{getCategoryIcon(goal.goalCategory)}</Text>
										<Text style={detailStyles.goalCardTitle}>{goal.goalName}</Text>
									</HStack>
									<HStack className="items-end" space="xs">
										<Text style={detailStyles.goalCardAmountAchieved}>
											{constants.CURRENCY_SYMBOL}{goal.currentAmount.toLocaleString()}
										</Text>
										<Text style={detailStyles.goalCardAmountTarget}>
											of {constants.CURRENCY_SYMBOL}{goal.targetAmount.toLocaleString()}
										</Text>
									</HStack>
									<Text style={detailStyles.goalCardSub}>{timeLeftText}</Text>
								</VStack>
								<VStack className="items-center justify-center pl-4">
									<CircularProgress percent={percent} size={70} strokeWidth={6} />
								</VStack>
							</HStack>
						</VStack>
					</Pressable>
				);
			})}
		</VStack>
	);
}

const styles = StyleSheet.create({
	card: {
		borderRadius: 16,
		padding: 16,
		backgroundColor: '#fff',
	},
	headerRow: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	header: {
		fontWeight: 'bold',
		fontSize: 17,
		color: '#0f172a',
	},
	goalIcon: {
		fontSize: 22,
	},
	goalName: {
		fontWeight: '600',
		fontSize: 15,
		color: '#1e293b',
	},
});

const detailStyles = StyleSheet.create({
	addGoalBtn: {
		backgroundColor: '#fff',
		borderRadius: 24,
		paddingVertical: 10,
		paddingHorizontal: 18,
		alignSelf: 'flex-start',
		marginBottom: 8,
		borderWidth: 1,
		borderColor: '#e2e8f0',
	},
	addGoalBtnInner: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	addGoalIcon: {
		fontSize: 22,
		color: '#1d4ed8',
		marginRight: 8,
	},
	addGoalText: {
		fontSize: 16,
		fontWeight: '600',
		color: '#0f172a',
	},
	goalCard: {
		borderRadius: 16,
		padding: 18,
		backgroundColor: '#fff',
		borderWidth: 1,
		borderColor: '#e2e8f0',
	},
	goalCardTitle: {
		fontSize: 18,
		fontWeight: '700',
		color: '#0f172a',
	},
	goalCardBody: {
		justifyContent: "space-between",
		alignItems: 'center',
	},
	goalCardSub: {
		fontSize: 13,
		color: '#64748b',
		marginTop: 4,
	},
	goalCardAmountAchieved: {
		fontSize: 18,
		fontWeight: 'bold',
		color: '#1e293b',
	},
	goalCardAmountTarget: {
		color: '#64748b',
		fontSize: 14,
		paddingBottom: 2,
	},
});
