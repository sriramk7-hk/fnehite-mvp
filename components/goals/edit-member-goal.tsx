import React from 'react';
import { Surface } from "@/components/ui/surface";
import { View, Text, StyleSheet, Dimensions, ActivityIndicator } from "react-native";
import { LineChart } from "react-native-chart-kit";
import constants from "@/constants/constants";
import { useQuery } from '@tanstack/react-query';
import { fetchGoalById, goalKeys } from '@/api/goals';
import { useMembersStore } from '@/stores/membersStore';
import { useLocalSearchParams } from 'expo-router';
import { CircularProgress } from '../ui/CircularProgress';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { FormSkeleton } from '@/components/ui/loader-skeleton';
import { Divider } from '@/components/ui/divider';
import { formatDateWithTime } from '@/utils/util';

const chartConfig = {
    backgroundGradientFrom: "#fff",
    backgroundGradientTo: "#fff",
    color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
    propsForDots: {
        r: "4",
        strokeWidth: "2",
        stroke: "#fff",
    },
    propsForBackgroundLines: {
        stroke: "#f1f5f9",
    },
};

export function EditMemberGoal() {
    const params = useLocalSearchParams();
    const goalId = params.id as string

    console.log(params, goalId)

    const { data: goalsResp, isLoading } = useQuery({
        queryKey: goalKeys.goalById(goalId),
        queryFn: () => fetchGoalById(goalId),
        enabled: !!goalId,
    });

    if (isLoading) {
        return (
            <Surface style={styles.card}>
                <FormSkeleton />
            </Surface>
        );
    }

    const goal = goalsResp?.goal;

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

    // Dummy performance chart data for visual fidelity as requested
    const chartData = {
        labels: ["Jan", "Feb", "Mar", "Apr", "May"],
        datasets: [
            {
                data: [
                    currentAmount * 0.5,
                    currentAmount * 0.65,
                    currentAmount * 0.8,
                    currentAmount * 0.9,
                    currentAmount
                ],
                color: () => "#2563eb",
                strokeWidth: 3,
            }
        ],
    };

    return (
        <VStack space="xl">
            {/* Goal Progress Section */}
            <Surface style={styles.card}>
                <VStack space={"lg"}>
                    <VStack>
                        <Text style={styles.title}>{goal.goalName}</Text>
                        <Text style={styles.subtitle}>Goal Progress</Text>
                    </VStack>
                    <Divider />
                    <HStack className="items-center justify-between mt-6 mb-4 px-2" space="lg">
                        <VStack className="items-center" space="xs">
                            <Text style={styles.metricLabel}>Current</Text>
                            <Text style={styles.metricValuePrimary}>{constants.CURRENCY_SYMBOL}{currentAmount.toLocaleString()}</Text>
                        </VStack>

                        <View style={styles.progressContainer}>
                            <CircularProgress percent={percent} size={110} strokeWidth={8} />
                        </View>

                        <VStack className="items-center" space="xs">
                            <Text style={styles.metricLabel}>Target</Text>
                            <Text style={styles.metricValueSecondary}>{constants.CURRENCY_SYMBOL}{targetAmount.toLocaleString()}</Text>
                        </VStack>
                    </HStack>
                    <Divider />
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Est. Completion</Text>
                        <Text style={styles.infoValue}>{new Date(goal.targetDate).toLocaleDateString()}</Text>
                    </View>
                </VStack>
            </Surface>

            {/* Performance Chart Section */}
            <Surface style={styles.card}>
                <Text style={styles.sectionTitle}>Performance Tracking</Text>
                <View style={styles.chartWrapper}>
                    <LineChart
                        data={chartData}
                        width={Dimensions.get("window").width - 80}
                        height={180}
                        chartConfig={chartConfig}
                        bezier
                        style={styles.chart}
                        withShadow={false}
                        withInnerLines={true}
                        withOuterLines={false}
                        fromZero
                    />
                </View>
            </Surface>

            {/* Funds as Contributions Section */}
            <Surface style={styles.card}>
                <Text style={styles.sectionTitle}>Funds as Contributions</Text>
                {goal.contributions && goal.contributions.length > 0 ? (
                    goal.contributions.map((contribution: any, index: number) => (
                        <HStack key={contribution.orderId || index} style={styles.contributionRow}>
                            <VStack className='w-3/4'>
                                <Text style={styles.contributionFundName}>
                                    {contribution.fundName || "Unknown Mutual Fund"}
                                </Text>
                                <Text style={styles.contributionDate}>
                                    {formatDateWithTime(contribution.date)}
                                </Text>
                            </VStack>
                            <VStack className='w-1/4 items-end'>
                                <Text style={styles.contributionAmount}>
                                    {constants.CURRENCY_SYMBOL}{parseFloat(contribution.amount?.toString() || "0").toLocaleString()}
                                </Text>
                            </VStack>
                        </HStack>
                    ))
                ) : (
                    <Text style={styles.emptyText}>No contributions logged yet.</Text>
                )}
            </Surface>
        </VStack>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#0f172a',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: '#64748b',
        textAlign: 'center',
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: 16,
    },
    progressContainer: {
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
    },
    metricLabel: {
        fontSize: 13,
        color: '#64748b',
        fontWeight: '500',
    },
    metricValuePrimary: {
        fontSize: 18,
        fontWeight: '700',
        color: '#2563eb',
    },
    metricValueSecondary: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0f172a',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    infoLabel: {
        fontSize: 14,
        color: '#64748b',
    },
    infoValue: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1e293b',
    },
    chartWrapper: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    chart: {
        borderRadius: 12,
        paddingRight: 10,
    },
    contributionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f8fafc',
    },
    contributionFundName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: 4,
    },
    contributionDate: {
        fontSize: 12,
        color: '#94a3b8',
    },
    contributionAmount: {
        fontSize: 16,
        fontWeight: '700',
        color: '#0f172a',
    },
    emptyText: {
        fontSize: 14,
        color: '#94a3b8',
        textAlign: 'center',
        fontStyle: 'italic',
        marginTop: 8,
    }
});