import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert, ScrollView } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import constants from '@/constants/constants';
import { useRouter } from 'expo-router';
import { CircularProgress } from '@/components/ui/CircularProgress';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    fetchGoals,
    fetchAchievedGoals,
    goalKeys,
    updateGoalTargetDate,
    cancelGoal,
} from '@/api/goals';
import { useMembersStore } from '@/stores/membersStore';
import { ListSkeleton } from '@/components/ui/loader-skeleton';
import { NoData } from '@/components/ui/no-data';
import { NativeDatePicker } from '@/components/native-date-picker';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import TabBar from '@/components/ui/tab-bar';
import { GOAL_TABS, DREAM_IDEAS, getCategoryIcon, getCategoryTint } from '@/data/goals';
import { Heading } from '@/components/ui/heading';
import {
    Modal,
    ModalBackdrop,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    ModalCloseButton,
} from '@/components/ui/modal';
import { Icon, CloseIcon } from '@/components/ui/icon';
import { ProgressBar } from '@/components/ui/progress-bar';

type Status = 'on_track' | 'attention' | 'overdue' | 'achieved' | 'cancelled';

const formatIN = (n: number) => (n || 0).toLocaleString('en-IN');

function computeStatus(goal: any): Status {
    if (goal.isOverdue) return 'overdue';
    const target = new Date(goal.targetDate);
    const now = new Date();
    const totalMs = target.getTime() - new Date(goal.startDate || goal.createdAt || now).getTime();
    const elapsed = now.getTime() - new Date(goal.startDate || goal.createdAt || now).getTime();
    if (totalMs <= 0) return 'attention';
    const timeRatio = Math.min(1, Math.max(0, elapsed / totalMs));
    const progressRatio = goal.targetAmount > 0 ? goal.currentAmount / goal.targetAmount : 0;
    // If progress is well behind time by more than 10%, flag attention.
    if (progressRatio + 0.1 < timeRatio) return 'attention';
    return 'on_track';
}

function statusPillStyle(status: Status) {
    switch (status) {
        case 'overdue':
            return { bg: '#FBE7E8', color: '#D64550', label: 'Overdue' };
        case 'attention':
            return { bg: '#F7ECD3', color: '#8B6A1E', label: 'Needs attention' };
        case 'on_track':
        default:
            return { bg: '#DFF3E8', color: '#1E9C6A', label: 'On track' };
    }
}

function progressFillColor(status: Status) {
    if (status === 'overdue') return '#D64550';
    if (status === 'attention') return '#C89A3D';
    return '#40309B';
}

function timeLeftText(target: Date) {
    const now = new Date();
    const diffMs = target.getTime() - now.getTime();
    if (diffMs <= 0) return 'Target date passed';
    const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    const years = Math.floor(days / 365);
    const months = Math.floor((days % 365) / 30);
    if (years > 0) return `${years} yr${years > 1 ? 's' : ''} left`;
    if (months > 0) return `${months} mo left`;
    return `${days} days left`;
}

// Suggested monthly top-up when the goal is off-track.
function computeCatchUpMonthly(goal: any) {
    const target = new Date(goal.targetDate);
    const now = new Date();
    const monthsLeft = Math.max(
        1,
        (target.getFullYear() - now.getFullYear()) * 12 + (target.getMonth() - now.getMonth())
    );
    const remaining = Math.max(0, (goal.targetAmount || 0) - (goal.currentAmount || 0));
    const currentMonthly = goal.monthlySIP || 0;
    // Simple linear catch-up (no interest): what monthly gets us to remaining in monthsLeft.
    const needed = remaining / monthsLeft;
    return Math.max(0, Math.round(needed - currentMonthly));
}

/* ============================================================
   Hero card — combined progress ring + totals (HTML #goals hero)
   ============================================================ */
function GoalsHero({ goals }: { goals: any[] }) {
    const totals = useMemo(() => {
        const target = goals.reduce((a, g) => a + (g.targetAmount || 0), 0);
        const current = goals.reduce((a, g) => a + (g.currentAmount || 0), 0);
        const monthly = goals.reduce((a, g) => a + (g.monthlySIP || 0), 0);
        const percent = target > 0 ? Math.round((current / target) * 100) : 0;
        return { target, current, monthly, percent, count: goals.length };
    }, [goals]);

    const size = 92;
    const stroke = 9;
    const radius = (size - stroke) / 2;
    const circ = 2 * Math.PI * radius;
    const offset = circ * (1 - Math.min(100, totals.percent) / 100);

    return (
        <LinearGradient
            colors={['#40309B', '#5A46C6', '#7B62E8']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={heroStyles.card}
        >
            <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
                <Svg width={size} height={size}>
                    <Circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(255,255,255,0.2)" strokeWidth={stroke} fill="none" />
                    <Circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke="#F2C879"
                        strokeWidth={stroke}
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${circ},${circ}`}
                        strokeDashoffset={offset}
                        rotation="-90"
                        origin={`${size / 2},${size / 2}`}
                    />
                </Svg>
                <View style={heroStyles.ringLabel}>
                    <Text style={heroStyles.ringPct}>{totals.percent}%</Text>
                    <Text style={heroStyles.ringMeta}>FUNDED</Text>
                </View>
            </View>
            <VStack style={{ flex: 1, marginLeft: 18 }}>
                <Text style={heroStyles.caption}>All dreams together</Text>
                <Text style={heroStyles.big}>
                    {constants.CURRENCY_SYMBOL}
                    {formatIN(totals.current)}{' '}
                    <Text style={heroStyles.bigMuted}>
                        of {constants.CURRENCY_SYMBOL}
                        {formatIN(totals.target)}
                    </Text>
                </Text>
                <HStack space="lg" className="mt-2">
                    <Text style={heroStyles.stat}>
                        <Text style={heroStyles.statBold}>
                            {constants.CURRENCY_SYMBOL}
                            {formatIN(totals.monthly)}
                        </Text>
                        <Text style={heroStyles.statMuted}> /month</Text>
                    </Text>
                    <Text style={heroStyles.stat}>
                        <Text style={heroStyles.statBold}>{totals.count}</Text>
                        <Text style={heroStyles.statMuted}> active goals</Text>
                    </Text>
                </HStack>
            </VStack>
        </LinearGradient>
    );
}

/* ============================================================
   Goal card (HTML #goals active-goal card)
   ============================================================ */
function GoalCard({
    goal,
    onPress,
    isOverdue,
    isExpanding,
    isSaving,
    onExtend,
    onSaveExtend,
    onCancelExtend,
    onCancelGoal,
    newTargetDate,
    onPickDate,
}: any) {
    const status: Status = computeStatus(goal);
    const pill = statusPillStyle(status);
    const percent = goal.targetAmount > 0 ? Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100)) : 0;
    const target = new Date(goal.targetDate);
    const targetYear = target.getFullYear();
    const monthlySIP = goal.monthlySIP || 0;
    const nudgeMonthly = status !== 'on_track' ? computeCatchUpMonthly(goal) : 0;

    return (
        <Pressable onPress={onPress} style={styles.card}>
            <HStack space="md" className="items-start">
                <View style={[styles.iconTile, { backgroundColor: getCategoryTint(goal.goalCategory) }]}>
                    <Text style={styles.iconEmoji}>{getCategoryIcon(goal.goalCategory)}</Text>
                </View>
                <VStack style={{ flex: 1 }}>
                    <HStack className="items-center justify-between">
                        <Text style={styles.cardTitle} numberOfLines={1}>
                            {goal.goalName}
                        </Text>
                        <View style={[styles.pill, { backgroundColor: pill.bg }]}>
                            <Text style={[styles.pillText, { color: pill.color }]}>{pill.label}</Text>
                        </View>
                    </HStack>
                    <Text style={styles.cardHint}>
                        Target {constants.CURRENCY_SYMBOL}
                        {formatIN(goal.targetAmount)} by {targetYear}
                        {monthlySIP > 0 ? ` · SIP ${constants.CURRENCY_SYMBOL}${formatIN(monthlySIP)}/mo` : ''}
                    </Text>
                </VStack>
            </HStack>

            <View style={{ marginTop: 14, marginBottom: 8 }}>
                <ProgressBar
                    percent={percent}
                    width="fluid"
                    height={8}
                    backgroundColor="#F4EFE5"
                    fillColor={progressFillColor(status)}
                />
            </View>

            <HStack className="justify-between">
                <Text style={styles.cardAmount}>
                    {constants.CURRENCY_SYMBOL}
                    {formatIN(goal.currentAmount)}
                </Text>
                <Text style={styles.cardSub}>
                    {percent}% · {timeLeftText(target)}
                </Text>
            </HStack>

            {status !== 'on_track' && status !== 'overdue' && nudgeMonthly > 0 && (
                <View style={styles.nudge}>
                    <Text style={styles.nudgeText}>
                        💡 Adding <Text style={styles.nudgeStrong}>{constants.CURRENCY_SYMBOL}{formatIN(nudgeMonthly)}</Text>
                        /month brings this dream back on schedule.
                    </Text>
                </View>
            )}

            {isOverdue && (
                <View style={styles.overduePanel}>
                    <Text style={styles.overdueSub}>
                        This goal missed its target date. Set a new deadline to keep it active.
                    </Text>
                    {isExpanding ? (
                        <VStack space="sm" className="mt-2">
                            <NativeDatePicker
                                value={newTargetDate}
                                placeholder="Pick a new target date"
                                onChange={onPickDate}
                            />
                            <HStack space="sm">
                                <Button size="sm" variant="outline" className="flex-1 rounded-full" onPress={onCancelExtend}>
                                    <ButtonText>Cancel</ButtonText>
                                </Button>
                                <Button size="sm" className="flex-1 bg-blue-600 rounded-full" onPress={onSaveExtend} isDisabled={isSaving}>
                                    {isSaving && <ButtonSpinner />}
                                    <ButtonText className="text-white">Save</ButtonText>
                                </Button>
                            </HStack>
                        </VStack>
                    ) : (
                        <HStack space="sm" className="mt-2">
                            <Button size="sm" variant="outline" className="border-red-600 flex-1 rounded-full" onPress={onCancelGoal}>
                                <ButtonText className="text-red-600 font-bold">Cancel Goal</ButtonText>
                            </Button>
                            <Button size="sm" className="bg-blue-600 flex-1 rounded-full" onPress={onExtend}>
                                <ButtonText className="text-white font-bold">Extend Date</ButtonText>
                            </Button>
                        </HStack>
                    )}
                </View>
            )}
        </Pressable>
    );
}

/* ============================================================
   Main component
   ============================================================ */
export function MemberGoalsDetail() {
    const router = useRouter();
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
        },
    });

    const cancelMutation = useMutation({
        mutationFn: (goalId: string) => cancelGoal(goalId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: goalKeys.investorGoals(currentMember?.id || '') });
            queryClient.invalidateQueries({ queryKey: goalKeys.investorAchievedGoals(currentMember?.id || '') });
        },
        onError: (err: any) => {
            Alert.alert('Error', err?.message || 'Failed to cancel goal.');
        },
    });

    const openGoal = (goalId: string) => {
        router.push({ pathname: '/(goals)/edit-member-goals', params: { id: goalId } });
    };

    const handleAddGoal = (category?: string) => {
        router.push({
            pathname: '/(goals)/add-member-goals',
            params: category ? { category } : undefined,
        } as any);
    };

    const handleExtendSubmit = (goalId: string) => {
        const date = newTargetDates[goalId];
        if (!date) {
            Alert.alert('Select a Date', 'Please pick a new target date before submitting.');
            return;
        }
        extendMutation.mutate({ goalId, targetDate: date.toISOString() });
    };

    const handleCancelGoal = (goalId: string) => {
        Alert.alert(
            'Cancel Goal?',
            'This will stop tracking this goal and move it to your history. Current contributions will be saved.',
            [
                { text: 'No, keep it', style: 'cancel' },
                { text: 'Yes, Cancel', style: 'destructive', onPress: () => cancelMutation.mutate(goalId) },
            ]
        );
    };

    const activeGoals = goalsResp?.goals || [];
    const achievedGoals = achievedResp?.goals || [];

    return (
        <VStack space="lg">
            <GoalsHero goals={activeGoals} />

            <TabBar
                tabs={GOAL_TABS.map(tab => ({
                    ...tab,
                    count: tab.value === 'active' ? activeGoals.length : achievedGoals.length,
                }))}
                selectedValue={activeTab}
                onSelect={(val: any) => setActiveTab(val)}
            />

            {activeTab === 'active' && (
                <VStack space="md">
                    {isLoadingActive ? (
                        <ListSkeleton />
                    ) : activeGoals.length === 0 ? (
                        <NoData message="No active goals yet — start your first dream." />
                    ) : (
                        activeGoals.map((goal: any) => {
                            const isOverdue = goal.isOverdue === true;
                            const isExpanding = extendingGoalId === goal.goalId;
                            const isSaving =
                                extendMutation.isPending && extendMutation.variables?.goalId === goal.goalId;

                            return (
                                <GoalCard
                                    key={goal.goalId}
                                    goal={goal}
                                    isOverdue={isOverdue}
                                    isExpanding={isExpanding}
                                    isSaving={isSaving}
                                    newTargetDate={newTargetDates[goal.goalId]}
                                    onPress={() => !isOverdue && openGoal(goal.goalId)}
                                    onExtend={() => setExtendingGoalId(goal.goalId)}
                                    onSaveExtend={() => handleExtendSubmit(goal.goalId)}
                                    onCancelExtend={() => setExtendingGoalId(null)}
                                    onCancelGoal={() => handleCancelGoal(goal.goalId)}
                                    onPickDate={(d: Date) =>
                                        setNewTargetDates(prev => ({ ...prev, [goal.goalId]: d }))
                                    }
                                />
                            );
                        })
                    )}

                    <View>
                        <Text style={styles.sectionHead}>Dream ideas</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={{ marginTop: 6 }}
                            contentContainerStyle={{ gap: 8, paddingRight: 8 }}
                        >
                            {DREAM_IDEAS.map(idea => (
                                <Pressable
                                    key={idea.key}
                                    onPress={() => handleAddGoal(idea.key)}
                                    style={styles.chip}
                                >
                                    <Text style={styles.chipText}>{idea.label}</Text>
                                </Pressable>
                            ))}
                        </ScrollView>
                    </View>

                    <Button size="lg" onPress={() => handleAddGoal()} className="rounded-full">
                        <ButtonText>Create New Goal</ButtonText>
                    </Button>
                </VStack>
            )}

            {activeTab === 'achieved' && (
                <VStack space="md">
                    {isLoadingAchieved ? (
                        <ListSkeleton />
                    ) : achievedGoals.length === 0 ? (
                        <NoData message="No achieved goals yet. Keep going!" />
                    ) : (
                        achievedGoals.map((goal: any, index: number) => {
                            const isAchieved = goal.isAchieved;
                            return (
                                <VStack
                                    key={index}
                                    style={[styles.card, isAchieved ? styles.achievedCard : styles.cancelledCard]}
                                >
                                    <HStack className="items-center" space="xs" style={{ marginBottom: 8 }}>
                                        <Text style={{ fontSize: 14 }}>{isAchieved ? '🏆' : '🛑'}</Text>
                                        <Text
                                            style={[
                                                styles.achievedLabel,
                                                !isAchieved && { color: '#7A7591' },
                                            ]}
                                        >
                                            {isAchieved ? 'ACHIEVED' : 'CANCELLED'}
                                        </Text>
                                    </HStack>
                                    <HStack space="md" className="items-center">
                                        <View
                                            style={[
                                                styles.iconTile,
                                                { backgroundColor: getCategoryTint(goal.goalCategory) },
                                            ]}
                                        >
                                            <Text style={styles.iconEmoji}>{getCategoryIcon(goal.goalCategory)}</Text>
                                        </View>
                                        <VStack style={{ flex: 1 }}>
                                            <Text style={styles.cardTitle}>{goal.goalName}</Text>
                                            <Text style={styles.cardHint}>
                                                {constants.CURRENCY_SYMBOL}
                                                {formatIN(goal.currentAmount)} of {constants.CURRENCY_SYMBOL}
                                                {formatIN(goal.targetAmount)}
                                            </Text>
                                        </VStack>
                                        <CircularProgress
                                            noText
                                            percent={
                                                isAchieved
                                                    ? 100
                                                    : Math.min(
                                                          100,
                                                          Math.round((goal.currentAmount / goal.targetAmount) * 100)
                                                      )
                                            }
                                            size={54}
                                            strokeWidth={5}
                                        />
                                    </HStack>
                                    {goal.contributions && goal.contributions.length > 0 && (
                                        <Button
                                            variant="outline"
                                            size="xs"
                                            className="mt-4 border-emerald-200 rounded-full"
                                            onPress={() => setSelectedGoalForModal(goal)}
                                        >
                                            <ButtonText className="text-emerald-700 font-bold">
                                                View Contribution Breakdown
                                            </ButtonText>
                                        </Button>
                                    )}
                                </VStack>
                            );
                        })
                    )}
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
                            <Heading size="lg" className="text-slate-900">
                                {selectedGoalForModal?.goalName}
                            </Heading>
                            <Text className="text-slate-500 text-sm">Contribution Breakdown</Text>
                        </VStack>
                        <ModalCloseButton>
                            <Icon as={CloseIcon} className="text-slate-400" />
                        </ModalCloseButton>
                    </ModalHeader>
                    <ModalBody>
                        <VStack space="md">
                            {selectedGoalForModal?.contributions?.map((item: any, i: number) => (
                                <HStack
                                    key={i}
                                    className="justify-between items-center py-3 border-b border-slate-50"
                                >
                                    <VStack className="flex-1 pr-6">
                                        <Text className="font-semibold text-slate-800 leading-tight">
                                            {item.fundName}
                                        </Text>
                                    </VStack>
                                    <Text className="font-bold text-emerald-600 text-lg">
                                        {constants.CURRENCY_SYMBOL}
                                        {(item.amount || item.amountContributed)?.toLocaleString('en-IN')}
                                    </Text>
                                </HStack>
                            ))}
                        </VStack>
                    </ModalBody>
                    <ModalFooter className="mt-6">
                        <Button onPress={() => setSelectedGoalForModal(null)} className="rounded-full">
                            <ButtonText className="text-white font-bold">Done</ButtonText>
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </VStack>
    );
}

const heroStyles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 18,
        borderRadius: 20,
    },
    ringLabel: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    ringPct: { color: '#FFFFFF', fontSize: 19, fontWeight: '800' },
    ringMeta: { color: 'rgba(255,255,255,0.8)', fontSize: 8.5, fontWeight: '700' },
    caption: { color: 'rgba(255,255,255,0.8)', fontSize: 11.5 },
    big: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', marginTop: 2 },
    bigMuted: { color: 'rgba(255,255,255,0.75)', fontSize: 12, fontWeight: '600' },
    stat: { color: '#FFFFFF' },
    statBold: { color: '#FFFFFF', fontWeight: '800', fontSize: 12 },
    statMuted: { color: 'rgba(255,255,255,0.75)', fontSize: 11 },
});

const styles = StyleSheet.create({
    sectionHead: { fontSize: 14, fontWeight: '800', color: '#231F3D', marginTop: 8 },
    card: {
        padding: 18,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#EBE3D4',
    },
    achievedCard: { borderColor: '#B8E2C7', backgroundColor: '#F2FBF5' },
    cancelledCard: { borderColor: '#EBE3D4', backgroundColor: '#FAF6EF' },
    iconTile: {
        width: 48,
        height: 48,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconEmoji: { fontSize: 21 },
    cardTitle: { fontSize: 15, fontWeight: '800', color: '#231F3D', flex: 1, paddingRight: 8 },
    cardHint: { fontSize: 12, color: '#7A7591', marginTop: 2 },
    cardAmount: { fontSize: 13, fontWeight: '800', color: '#231F3D' },
    cardSub: { fontSize: 12, color: '#7A7591', fontWeight: '600' },
    pill: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999 },
    pillText: { fontSize: 10.5, fontWeight: '700' },
    nudge: {
        marginTop: 12,
        padding: 12,
        borderRadius: 12,
        backgroundColor: '#F7ECD3',
    },
    nudgeText: { fontSize: 11.5, lineHeight: 18, color: '#4A4663' },
    nudgeStrong: { fontWeight: '800', color: '#231F3D' },
    overduePanel: {
        marginTop: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#FBE7E8',
    },
    overdueSub: { fontSize: 12.5, color: '#D64550' },
    achievedLabel: { fontSize: 11, fontWeight: '700', color: '#1E9C6A', letterSpacing: 1 },
    chip: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 999,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#EBE3D4',
    },
    chipText: { fontSize: 12.5, fontWeight: '600', color: '#231F3D' },
});
