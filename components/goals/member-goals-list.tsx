
import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Surface } from '@/components/ui/surface';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import TouchableOpacityLink from '@/components/ui/touchableopacitylink';
import constants from "@/constants/constants"

const GOALS = [
	{
		id: 1,
		name: 'College Fund',
		target: 75000,
		achieved: 12000,
	},
	// Add more goals as needed
];

export default function MemberGoalsList({ onViewAll }: { onViewAll: (() => void) }) {
	return (
		<Surface style={styles.card}>
			<VStack space="md">
				<HStack style={styles.headerRow}>
					<Text style={styles.header}>Goals</Text>
					<TouchableOpacityLink badge text="View All" onPress={onViewAll} />
				</HStack>
				{GOALS.map(goal => {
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
