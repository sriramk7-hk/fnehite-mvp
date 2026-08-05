import React from 'react';
import { Surface } from '@/components/ui/surface';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import constants from '@/constants/constants';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchGoalById, goalKeys } from '@/api/goals';
import { useLocalSearchParams, useRouter, useFocusEffect } from 'expo-router';
import { CircularProgress } from '../ui/CircularProgress';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { FormSkeleton } from '@/components/ui/loader-skeleton';
import { Divider } from '@/components/ui/divider';
import { Button, ButtonText } from '@/components/ui/button';
import { MemoryTimeline } from '../memories/memory-timeline';
import { SectionHeader } from '@/components/ui/section-header';
import { useGoalsStore } from '@/stores/goalsStore';
import { getCategoryIcon, getCategoryTint } from '@/data/goals';

export function EditMemberGoal() {
    const params = useLocalSearchParams();
    const goalId = params.id as string;
    const router = useRouter();
    const queryClient = useQueryClient();
    const setPreselectedGoalIdForInvestment = useGoalsStore(s => s.setPreselectedGoalIdForInvestment);

    const { data: goalResp, isLoading: isLoadingGoal } = useQuery({
        queryKey: goalKeys.goalById(goalId),
        queryFn: () => fetchGoalById(goalId),
        enabled: !!goalId,
    });

    // Refetch when the screen regains focus so the credited amount from the
    // `MF_PURCHASE_SUCCESSFUL` webhook shows up as soon as it lands.
    useFocusEffect(
        React.useCallback(() => {
            if (goalId) {
                queryClient.invalidateQueries({ queryKey: goalKeys.goalById(goalId) });
            }
        }, [goalId, queryClient])
    );

    if (isLoadingGoal) {
        return (
            <Surface style={styles.card}>
                <FormSkeleton />
            </Surface>
        );
    }

    const goal = goalResp?.goal;
    if (!goal) {
        return (
            <Surface style={styles.card}>
                <Text style={styles.subtitle}>Goal not found.</Text>
            </Surface>
        );
    }

    const targetAmount = goal.targetAmount || 1;
    const currentAmount = goal.currentAmount || 0;
    const percent = Math.min(100, Math.round((currentAmount / targetAmount) * 100));
    const targetYear = new Date(goal.targetDate).getFullYear();
    const contributions: any[] = Array.isArray(goal.contributions) ? goal.contributions : [];

    const handleAddInvestment = () => {
        setPreselectedGoalIdForInvestment(String(goalId));
        router.push('/(investment)/select-fund');
    };

    return (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
            <VStack space="xl">
                <Surface style={styles.card}>
                    <VStack space="lg">
                        <HStack space="md" className="items-center">
                            <View style={[styles.iconTile, { backgroundColor: getCategoryTint(goal.goalCategory) }]}>
                                <Text style={styles.iconEmoji}>{getCategoryIcon(goal.goalCategory)}</Text>
                            </View>
                            <VStack style={{ flex: 1 }}>
                                <Text style={styles.title}>{goal.goalName}</Text>
                                <Text style={styles.subtitle}>Target by {targetYear}</Text>
                            </VStack>
                        </HStack>

                        <Divider />

                        <HStack className="items-center justify-between px-2" space="lg">
                            <VStack className="items-center" space="xs">
                                <Text style={styles.metricLabel}>Current</Text>
                                <Text style={styles.metricValuePrimary}>
                                    {constants.CURRENCY_SYMBOL}
                                    {currentAmount.toLocaleString('en-IN')}
                                </Text>
                            </VStack>
                            <CircularProgress percent={percent} size={110} strokeWidth={8} />
                            <VStack className="items-center" space="xs">
                                <Text style={styles.metricLabel}>Target</Text>
                                <Text style={styles.metricValueSecondary}>
                                    {constants.CURRENCY_SYMBOL}
                                    {targetAmount.toLocaleString('en-IN')}
                                </Text>
                            </VStack>
                        </HStack>

                        <Button size="lg" onPress={handleAddInvestment} className="rounded-full">
                            <ButtonText>Add New Investment</ButtonText>
                        </Button>
                    </VStack>
                </Surface>

                {contributions.length > 0 && (
                    <Surface style={styles.card}>
                        <VStack space="md">
                            <Text style={styles.sectionTitle}>Contributions</Text>
                            <Text style={styles.sectionSubtitle}>
                                Investments funding this goal. Add a new investment above to keep it on track.
                            </Text>
                            <VStack space="sm" className="mt-2">
                                {contributions.map((c: any, i: number) => {
                                    const amt = parseFloat(c.amount?.toString() || c.amountContributed?.toString() || '0');
                                    return (
                                        <View key={c.orderId || i} style={styles.contribTile}>
                                            <VStack style={{ flex: 1 }}>
                                                <Text style={styles.contribName} numberOfLines={1}>
                                                    {c.fundName || 'Mutual Fund Investment'}
                                                </Text>
                                                {c.isSIP ? (
                                                    <Text style={styles.contribMeta}>
                                                        SIP · {constants.CURRENCY_SYMBOL}
                                                        {amt.toLocaleString('en-IN')}
                                                        {c.sipFrequency ? ` / ${c.sipFrequency}` : ''}
                                                    </Text>
                                                ) : (
                                                    <Text style={styles.contribMeta}>
                                                        {constants.CURRENCY_SYMBOL}
                                                        {amt.toLocaleString('en-IN')}
                                                    </Text>
                                                )}
                                            </VStack>
                                        </View>
                                    );
                                })}
                            </VStack>
                        </VStack>
                    </Surface>
                )}

                <VStack space="md">
                    <SectionHeader
                        title="Goal Timeline"
                        actionLabel="Add Memory"
                        onAction={() =>
                            router.push({ pathname: '/(memories)/add-memory', params: { goalId } } as any)
                        }
                    />
                    <MemoryTimeline goalId={goalId} />
                </VStack>
            </VStack>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    card: { padding: 20, borderRadius: 20 },
    title: { fontSize: 20, fontWeight: '800', color: '#231F3D' },
    subtitle: { fontSize: 13, color: '#7A7591', marginTop: 2 },
    iconTile: {
        width: 48,
        height: 48,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconEmoji: { fontSize: 22 },
    sectionTitle: { fontSize: 16, fontWeight: '800', color: '#231F3D' },
    sectionSubtitle: { fontSize: 12.5, color: '#7A7591', lineHeight: 18 },
    metricLabel: { fontSize: 12, color: '#7A7591', fontWeight: '500' },
    metricValuePrimary: { fontSize: 16, fontWeight: '800', color: '#40309B' },
    metricValueSecondary: { fontSize: 16, fontWeight: '800', color: '#231F3D' },
    contribTile: {
        padding: 12,
        borderRadius: 12,
        backgroundColor: '#FAF6EF',
        borderWidth: 1,
        borderColor: '#EBE3D4',
    },
    contribName: { fontSize: 13, fontWeight: '700', color: '#231F3D' },
    contribMeta: { fontSize: 12, color: '#7A7591', marginTop: 2 },
});
