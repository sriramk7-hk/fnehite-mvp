
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Surface } from '@/components/ui/surface';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import TouchableOpacityLink from '@/components/ui/touchableopacitylink';
import constants from "@/constants/constants"
import { useRouter } from "expo-router"
import { CircularProgress } from '../ui/CircularProgress';

const GOALS = [
	{
		id: 1,
		name: 'College Fund',
		target: 100000,
		achieved: 88000,
		yearsToGo: 2,
		color: '#38bdf8'
	},
	{
		id: 2,
		name: 'First Car',
		target: 20000,
		achieved: 8000,
		yearsToGo: 4,
		color: '#fb7185',
	},
	{
		id: 3,
		name: 'PS5 Console',
		target: 500,
		achieved: 300,
		monthsToGo: 9,
		color: '#a78bfa'
	},
];



export function MemberGoalsList() {
	const router = useRouter()

	const handleViewAllGoals = () => {
		router.push("/(goals)/member-goals-list")
	};
	
	return (
		<Surface style={styles.card}>
			<VStack space="md">
				<HStack style={styles.headerRow}>
					<Text style={styles.header}>Goals</Text>
					<TouchableOpacityLink badge text="View All" onPress={handleViewAllGoals} />
				</HStack>
				{GOALS.slice(0, 1).map(goal => {
					const percent = Math.min(100, Math.round((goal.achieved / goal.target) * 100));
					return (
						<HStack key={goal.id} style={styles.goalRow}>
							<HStack className="flex-1 items-center" space="sm">
								<Text style={styles.goalIcon}>🟢</Text>
								<Text style={styles.goalName}>{goal.name}</Text>
							</HStack>
							<VStack className="items-end" space="md">
								<Text style={styles.targetLabel}>Target: <Text style={styles.targetValue}>{constants.CURRENCY_SYMBOL}{goal.target.toLocaleString()}</Text></Text>
								<View style={styles.progressBarBg}>
									<View style={[styles.progressBarFill, { width: `${percent}%` }]} />
								</View>
								<Text style={styles.achievedLabel}>Achieved: <Text style={styles.achievedValue}>{constants.CURRENCY_SYMBOL}{goal.achieved.toLocaleString()}</Text> ({percent}%)</Text>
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

	const handleAddGoal = () => {
		router.push("/(goals)/add-member-goals")
	}

	const handleEditGoal = () => {
		router.push("/(goals)/edit-member-goals")
	}

	return (
		<VStack space="lg">
			<HStack className="justify-end">
				<Pressable style={detailStyles.addGoalBtn} onPress={handleAddGoal}>
					<HStack style={detailStyles.addGoalBtnInner}>
						<Text style={detailStyles.addGoalIcon}>＋</Text>
						<Text style={detailStyles.addGoalText}>Add Goal</Text>
					</HStack>
				</Pressable>
			</HStack>
			{GOALS.map(goal => {
				const percent = Math.min(100, Math.round((goal.achieved / goal.target) * 100));
				return (
					<Pressable key={goal.id} onPress={handleEditGoal}>
						<VStack space="md" style={[detailStyles.goalCard, { backgroundColor: goal.color }]}> 
							<Text style={detailStyles.goalCardTitle}>{goal.name}</Text>
							<HStack style={detailStyles.goalCardBody}>
								<VStack>
									<CircularProgress percent={percent} size={100} />
								</VStack>
								<VStack space="sm" className="justify-end">
									<Text style={detailStyles.goalCardTarget}>Target: <Text style={detailStyles.goalCardTargetValue}>{constants.CURRENCY_SYMBOL}{goal.target.toLocaleString()}</Text></Text>
									<Text style={detailStyles.goalCardAchieved}>Achieved: <Text style={detailStyles.goalCardAchievedValue}>{constants.CURRENCY_SYMBOL}{goal.achieved.toLocaleString()}</Text></Text>
									<Text style={detailStyles.goalCardSub}>{goal.yearsToGo ? `${goal.yearsToGo} years to go` : ''}{goal.monthsToGo ? `${goal.monthsToGo} months to go` : ''}</Text>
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
		color: '#222',
	},
	goalRow: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 10,
		gap: 8,
	},
	goalIcon: {
		fontSize: 18,
	},
	goalName: {
		fontWeight: '600',
		fontSize: 15,
		color: '#222',
	},
	targetLabel: {
		fontSize: 13,
		color: '#666',
	},
	targetValue: {
		fontWeight: 'bold',
		color: '#222',
		fontSize: 14,
	},
	progressBarBg: {
		height: 7,
		backgroundColor: '#e0f2fe',
		borderRadius: 5,
		width: 120,
		overflow: 'hidden',
	},
	progressBarFill: {
		height: 7,
		backgroundColor: '#4ade80',
		borderRadius: 5,
	},
	achievedLabel: {
		fontSize: 12,
		color: '#666',
	},
	achievedValue: {
		fontWeight: 'bold',
		color: '#222',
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
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.08,
		shadowRadius: 4,
		elevation: 2,
	},
	addGoalBtnInner: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	addGoalIcon: {
		fontSize: 22,
		color: '#38bdf8',
		marginRight: 8,
	},
	addGoalText: {
		fontSize: 16,
		fontWeight: '600',
		color: '#222',
	},
	goalCard: {
		borderRadius: 18,
		padding: 18,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.08,
		shadowRadius: 4,
		elevation: 2,
	},
	goalCardTitle: {
		fontSize: 22,
		fontWeight: 'bold',
		color: '#fff',
		textAlign: "center"
	},
	goalCardBody: {
		justifyContent: "space-between",
		alignItems: 'center',
	},
	goalCardSub: {
		fontSize: 13,
		color: '#fff',
		marginTop: 2,
	},
	goalCardTarget: {
		fontSize: 14,
		color: '#fff',
	},
	goalCardTargetValue: {
		fontWeight: 'bold',
		color: '#fff',
		fontSize: 15,
	},
	goalCardAchieved: {
		fontSize: 13,
		color: '#fff',
	},
	goalCardAchievedValue: {
		fontWeight: 'bold',
		color: '#fff',
		fontSize: 14,
	},
});
