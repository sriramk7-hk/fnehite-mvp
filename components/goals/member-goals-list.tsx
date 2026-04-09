import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { Surface } from '@/components/ui/surface';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import TouchableOpacityLink from '@/components/ui/touchableopacitylink';
import constants from "@/constants/constants";
import { useRouter } from "expo-router";
import { CircularProgress } from '@/components/ui/CircularProgress';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchGoals, fetchAchievedGoals, goalKeys, fetchTotalGoalsForInvestor, updateGoalTargetDate, cancelGoal } from '@/api/goals';
import { useMembersStore } from '@/stores/membersStore';
import { ListSkeleton } from '@/components/ui/loader-skeleton';
import { NoData } from '@/components/ui/no-data';
import { NativeDatePicker } from '@/components/native-date-picker';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import TabBar from '@/components/ui/tab-bar';
import { GOAL_TABS } from '@/data/goals';
import { Heading } from '@/components/ui/heading';
import { Modal, ModalBackdrop, ModalContent, ModalHeader, ModalBody, ModalFooter, ModalCloseButton } from '@/components/ui/modal';
import { Icon, CloseIcon } from '@/components/ui/icon';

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
		queryKey: goalKeys.investorTotalGoals(currentMember?.id || ''),
		queryFn: () => fetchTotalGoalsForInvestor(currentMember?.id || ''),
		enabled: !!currentMember?.id,
	});

	const handleViewAllGoals = () => {
		router.push("/(goals)/member-goals-list")
	};

	const totalGoals = goalsResp?.totalGoals || 0;
	const totalGoalAmount = goalsResp?.totalGoalAmount || 0;
	const totalSavedAmount = goalsResp?.totalSavedAmount || 0;

	const percent = totalGoalAmount > 0
		? Math.min(100, Math.round((totalSavedAmount / totalGoalAmount) * 100))
		: 0;

	return (
		<Surface style={styles.card}>
			<VStack space="md">
				<HStack style={styles.headerRow}>
					<Text style={styles.header}>Goals Overview</Text>
					<TouchableOpacityLink badge text="View All" onPress={handleViewAllGoals} />
				</HStack>
				{isLoading ? (
					<ListSkeleton />
				) : totalGoals === 0 ? (
					<NoData message="No Goals found." />
				) : (
					<HStack className='items-center justify-between'>
						<VStack space="sm" className="flex-1">
							<Text style={styles.summaryLabel}>{totalGoals} Active Goal{totalGoals !== 1 ? 's' : ''}</Text>
							<HStack className="items-end" space="xs">
								<Text style={styles.summaryAchieved}>
									{constants.CURRENCY_SYMBOL}{totalSavedAmount.toLocaleString()}
								</Text>
								<Text style={styles.summaryTarget}>
									of {constants.CURRENCY_SYMBOL}{totalGoalAmount.toLocaleString()}
								</Text>
							</HStack>
						</VStack>
						<VStack className="items-center justify-center pl-4">
							<CircularProgress percent={percent} size={60} noText strokeWidth={6} />
						</VStack>
					</HStack>
				)}
			</VStack>
		</Surface>
	);
}

// Detailed Goals Component
export function MemberGoalsDetail() {
	const router = useRouter()
	const queryClient = useQueryClient();
	const currentMember = useMembersStore(s => s.currentMember);

	const [activeTab, setActiveTab] = useState<'active' | 'achieved'>('active');
	const [extendingGoalId, setExtendingGoalId] = useState<string | null>(null);
	const [newTargetDates, setNewTargetDates] = useState<Record<string, Date>>({});
	const [selectedGoalForModal, setSelectedGoalForModal] = useState<any>(null);

	const { data: goalsResp, isLoading: isLoadingActive } = useQuery({
		queryKey: goalKeys.investorGoals(currentMember?.id || ''),
		queryFn: () => fetchGoals(currentMember?.id || ''),
		enabled: !!currentMember?.id,
	});

	const { data: achievedResp, isLoading: isLoadingAchieved } = useQuery({
		queryKey: goalKeys.investorAchievedGoals(currentMember?.id || ''),
		queryFn: () => fetchAchievedGoals(currentMember?.id || ''),
		enabled: !!currentMember?.id,
	});

	const extendMutation = useMutation({
		mutationFn: ({ goalId, targetDate }: { goalId: string; targetDate: string }) =>
			updateGoalTargetDate(goalId, targetDate),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: goalKeys.investorGoals(currentMember?.id || '') });
			setExtendingGoalId(null);
		},
		onError: (err: any) => {
			Alert.alert('Error', err?.message || 'Failed to extend goal target date.');
		}
	});

	const cancelMutation = useMutation({
		mutationFn: (goalId: string) => cancelGoal(goalId),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: goalKeys.investorGoals(currentMember?.id || '') });
			queryClient.invalidateQueries({ queryKey: goalKeys.investorAchievedGoals(currentMember?.id || '') });
		},
		onError: (err: any) => {
			Alert.alert('Error', err?.message || 'Failed to cancel goal.');
		}
	});

	const handleEditGoal = (goalId: string) => {
		router.push({ pathname: "/(goals)/edit-member-goals", params: { id: goalId } })
	}

	const handleExtendSubmit = (goalId: string) => {
		const date = newTargetDates[goalId];
		if (!date) {
			Alert.alert('Select a Date', 'Please pick a new target date before submitting.');
			return;
		}
		extendMutation.mutate({ goalId, targetDate: date.toISOString() });
	}

	const handleCancelGoal = (goalId: string) => {
		Alert.alert(
			"Cancel Goal?",
			"This will stop tracking this goal and move it to your history. Current contributions will be saved.",
			[
				{ text: "No, keep it", style: "cancel" },
				{ text: "Yes, Cancel", style: "destructive", onPress: () => cancelMutation.mutate(goalId) }
			]
		);
	};

	const activeGoals = goalsResp?.goals || [];
	const achievedGoals = achievedResp?.goals || [];

	return (
		<VStack space="lg">
			{/* Tab bar */}
			<TabBar
				tabs={GOAL_TABS.map(tab => ({
					...tab,
					count: tab.value === 'active' ? activeGoals.length : achievedGoals.length
				}))}
				selectedValue={activeTab}
				onSelect={(val: any) => setActiveTab(val)}
			/>

			{/* Active Goals Tab */}
			{activeTab === 'active' && (
				<VStack space="lg">
					{isLoadingActive ? (
						<ListSkeleton />
					) : activeGoals.length === 0 ? (
						<NoData message="No active goals found." />
					) : activeGoals.map((goal: any, index: number) => {
						const percent = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100)) || 0;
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

						const isOverdue = goal.isOverdue === true;
						const isExpanding = extendingGoalId === goal.goalId;
						const isSaving = extendMutation.isPending && extendMutation.variables?.goalId === goal.goalId;

						return (
							<VStack key={index} space="xs">
								<Pressable onPress={() => !isOverdue && handleEditGoal(goal.goalId)}>
									<VStack space="md" style={[detailStyles.goalCard, isOverdue && detailStyles.overdueCard]}>
										{isOverdue && (
											<HStack className="items-center" space="xs">
												<View style={detailStyles.overdueDot} />
												<Text style={detailStyles.overdueLabel}>OVERDUE</Text>
											</HStack>
										)}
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
												<Text style={[detailStyles.goalCardSub, isOverdue && { color: '#dc2626' }]}>{timeLeftText}</Text>
											</VStack>
											<VStack className="items-center justify-center pl-4">
												<CircularProgress percent={percent} size={70} strokeWidth={6} />
											</VStack>
										</HStack>
										{isOverdue && (
											<VStack space="sm" style={detailStyles.overduePanel}>
												<Text style={detailStyles.overdueSubtitle}>
													This goal missed its target date. Set a new deadline to keep it active.
												</Text>
												{isExpanding ? (
													<VStack space="sm">
														<NativeDatePicker
															value={newTargetDates[goal.goalId]}
															placeholder="Pick a new target date"
															onChange={(date) => setNewTargetDates(prev => ({ ...prev, [goal.goalId]: date }))}
														/>
														<HStack space="sm">
															<Button size="sm" variant="outline" onPress={() => setExtendingGoalId(null)} className="flex-1">
																<ButtonText>Cancel</ButtonText>
															</Button>
															<Button size="sm" onPress={() => handleExtendSubmit(goal.goalId)} isDisabled={isSaving} className="flex-1 bg-blue-600">
																{isSaving && <ButtonSpinner />}
																<ButtonText className="text-white">Save New Date</ButtonText>
															</Button>
														</HStack>
													</VStack>
												) : (
													<HStack space="md">
														<Button size="sm" variant="outline" className="border-red-600 flex-1" onPress={() => handleCancelGoal(goal.goalId)}>
															<ButtonText className="text-red-600 font-bold">Cancel Goal</ButtonText>
														</Button>
														<Button size="sm" className="bg-blue-600 flex-1" onPress={() => setExtendingGoalId(goal.goalId)}>
															<ButtonText className="text-white font-bold">Extend Date</ButtonText>
														</Button>
													</HStack>
												)}
											</VStack>
										)}
									</VStack>
								</Pressable>
							</VStack>
						);
					})}
				</VStack>
			)}

			{/* Achieved Goals Tab */}
			{activeTab === 'achieved' && (
				<VStack space="lg">
					{isLoadingAchieved ? (
						<ListSkeleton />
					) : achievedGoals.length === 0 ? (
						<NoData message="No achieved goals yet. Keep going!" />
					) : achievedGoals.map((goal: any, index: number) => {
						const isAchieved = goal.isAchieved;
						return (
							<VStack key={index} style={[detailStyles.goalCard, detailStyles.achievedCard]}>
								<HStack className="items-center" space="xs" style={{ marginBottom: 8 }}>
									<Text style={{ fontSize: 14 }}>{isAchieved ? '🏆' : '🛑'}</Text>
									<Text style={[detailStyles.achievedLabel, !isAchieved && { color: '#64748b' }]}>
										{isAchieved ? 'ACHIEVED' : 'CANCELLED'}
									</Text>
								</HStack>
								<HStack style={detailStyles.goalCardBody}>
									<VStack space="sm">
										<HStack space="md" className="items-center">
											<Text className='text-2xl'>{getCategoryIcon(goal.goalCategory)}</Text>
											<Text style={detailStyles.goalCardTitle}>{goal.goalName}</Text>
										</HStack>
										<HStack className="items-end" space="xs">
											<Text style={[detailStyles.goalCardAmountAchieved, isAchieved ? { color: '#059669' } : { color: '#64748b' }]}>
												{constants.CURRENCY_SYMBOL}{goal.currentAmount.toLocaleString()}
											</Text>
											<Text style={detailStyles.goalCardAmountTarget}>
												of {constants.CURRENCY_SYMBOL}{goal.targetAmount.toLocaleString()}
											</Text>
										</HStack>
										{(goal.completionDate || goal.cancelledDate) && (
											<Text style={detailStyles.goalCardSub}>
												{isAchieved ? 'Completed' : 'Cancelled'} on {new Date(goal.completionDate || goal.cancelledDate).toLocaleDateString()}
											</Text>
										)}
									</VStack>
									<VStack className="items-center justify-center pl-4">
										<CircularProgress noText percent={isAchieved ? 100 : Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100))} size={70} strokeWidth={6} />
									</VStack>
								</HStack>
								{goal.contributions && goal.contributions.length > 0 && (
									<Button
										variant="outline"
										size="xs"
										className="mt-4 border-emerald-200"
										onPress={() => setSelectedGoalForModal(goal)}
									>
										<ButtonText className="text-emerald-700 font-bold">View Contribution Breakdown</ButtonText>
									</Button>
								)}
							</VStack>
						);
					})}
				</VStack>
			)}

			<Modal
				isOpen={!!selectedGoalForModal}
				onClose={() => setSelectedGoalForModal(null)}
				size="md"
			>
				<ModalBackdrop />
				<ModalContent className="rounded-3xl p-6 bg-white">
					<ModalHeader className="border-b border-slate-100 pb-4 mb-4">
						<VStack>
							<Heading size="lg" className="text-slate-900">{selectedGoalForModal?.goalName}</Heading>
							<Text className="text-slate-500 text-sm">Contribution Breakdown</Text>
						</VStack>
						<ModalCloseButton>
							<Icon as={CloseIcon} className="text-slate-400" />
						</ModalCloseButton>
					</ModalHeader>
					<ModalBody>
						<VStack space="md">
							{selectedGoalForModal?.contributions?.map((item: any, i: number) => (
								<HStack key={i} className="justify-between items-center py-3 border-b border-slate-50">
									<VStack className="flex-1 pr-6">
										<Text className="font-semibold text-slate-800 leading-tight">{item.fundName}</Text>
									</VStack>
									<Text className="font-bold text-emerald-600 text-lg">
										{constants.CURRENCY_SYMBOL}{(item.amount || item.amountContributed)?.toLocaleString()}
									</Text>
								</HStack>
							))}
						</VStack>
					</ModalBody>
					<ModalFooter className="mt-6">
						<Button onPress={() => setSelectedGoalForModal(null)}>
							<ButtonText className="text-white font-bold">Done</ButtonText>
						</Button>
					</ModalFooter>
				</ModalContent>
			</Modal>
		</VStack>
	);
}



const styles = StyleSheet.create({
	card: {
		padding: 16,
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
	summaryLabel: {
		fontWeight: '600',
		fontSize: 16,
		color: '#1e293b',
	},
	summaryAchieved: {
		fontSize: 22,
		fontWeight: 'bold',
		color: '#0f172a',
	},
	summaryTarget: {
		color: '#64748b',
		fontSize: 14,
		paddingBottom: 4,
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
	overdueCard: {
		borderColor: '#fca5a5',
		backgroundColor: '#fff7f7',
	},
	achievedCard: {
		borderColor: '#6ee7b7',
		backgroundColor: '#f0fdf4',
	},
	overduePanel: {
		paddingTop: 12,
		borderTopWidth: 1,
		borderTopColor: '#fecaca',
		marginTop: 4,
	},
	overdueSubtitle: {
		fontSize: 13,
		color: '#b91c1c',
	},
	overdueDot: {
		width: 7,
		height: 7,
		borderRadius: 4,
		backgroundColor: '#dc2626',
	},
	overdueLabel: {
		fontSize: 11,
		fontWeight: '700',
		color: '#dc2626',
		letterSpacing: 1.2,
	},
	achievedLabel: {
		fontSize: 11,
		fontWeight: '700',
		color: '#059669',
		letterSpacing: 1.2,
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
