import React, { useState, useEffect } from 'react';
import { Surface } from "@/components/ui/surface";
import { View, Text, StyleSheet, Dimensions, ScrollView, Pressable, Platform, ActivityIndicator } from "react-native";
import constants from "@/constants/constants";
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchGoalById, goalKeys, fetchLinkableOrders, updateGoalOrders } from '@/api/goals';
import { useMembersStore } from '@/stores/membersStore';
import { useLocalSearchParams } from 'expo-router';
import { CircularProgress } from '../ui/CircularProgress';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { FormSkeleton, ListSkeleton } from '@/components/ui/loader-skeleton';
import { Divider } from '@/components/ui/divider';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Button, ButtonText } from '@/components/ui/button';
import { useMessage } from '@/context/MessageContext';
import { MemoryTimeline } from '../memories/memory-timeline';
import { SectionHeader } from '@/components/ui/section-header';
import { useRouter } from 'expo-router';
import MenuSwitch from '@/components/ui/menu-switch';
import { CONTRIBUTIONS_VIEW, MEMORIES_VIEW, VIEW_MENU } from '@/data/goals';

export function EditMemberGoal() {
    const params = useLocalSearchParams();
    const goalId = params.id as string;
    const currentMember = useMembersStore(s => s.currentMember);
    const { showMessage } = useMessage();
    const queryClient = useQueryClient();
    const router = useRouter();

    const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
    const [initialLinkedIds, setInitialLinkedIds] = useState<string[]>([]);
    const [viewMenu, setViewMenu] = useState<string>(VIEW_MENU[0].value);

    const { data: goalResp, isLoading: isLoadingGoal } = useQuery({
        queryKey: goalKeys.goalById(goalId),
        queryFn: () => fetchGoalById(goalId),
        enabled: !!goalId,
    });

    const { data: linkableOrdersResp, isLoading: isLoadingLinkable } = useQuery({
        queryKey: goalKeys.linkableOrders(currentMember?.id || ''),
        queryFn: () => fetchLinkableOrders(currentMember?.id || ''),
        enabled: !!currentMember?.id,
    });

    useEffect(() => {
        if (goalResp?.goal?.contributions) {
            const ids = goalResp.goal.contributions.map((c: any) => c.orderId);
            setInitialLinkedIds(ids);
            setSelectedOrderIds(ids);
        }
    }, [goalResp]);

    const updateMutation = useMutation({
        mutationFn: (payload: { linkOrderIds: string[], unlinkOrderIds: string[] }) =>
            updateGoalOrders(goalId, payload),
        onSuccess: () => {
            showMessage({ type: 'success', message: 'Contributions updated successfully!' });
            queryClient.invalidateQueries({ queryKey: goalKeys.goalById(goalId) });
            queryClient.invalidateQueries({ queryKey: goalKeys.linkableOrders(currentMember?.id || '') });
        },
        onError: (err: any) => {
            showMessage({ type: 'error', message: err.message || 'Failed to update contributions' });
        }
    });

    const handleUpdateContributions = () => {
        const linkOrderIds = selectedOrderIds.filter(id => !initialLinkedIds.includes(id));
        const unlinkOrderIds = initialLinkedIds.filter(id => !selectedOrderIds.includes(id));

        if (linkOrderIds.length === 0 && unlinkOrderIds.length === 0) {
            showMessage({ type: 'info', message: 'No changes detected.' });
            return;
        }

        updateMutation.mutate({ linkOrderIds, unlinkOrderIds });
    };

    const toggleSelection = (id: string) => {
        setSelectedOrderIds(prev =>
            prev.includes(id) ? prev.filter(oid => oid !== id) : [...prev, id]
        );
    };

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

    // Combine currently linked and available orders for a unified selection view
    const allOptions = [
        ...(goal.contributions || []).map((c: any) => ({ ...c, isInitiallyLinked: true })),
        ...(linkableOrdersResp?.orders || []).map((o: any) => ({ ...o, orderId: o.orderId, isInitiallyLinked: false }))
    ];

    return (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
            <VStack space="xl">
                {/* Goal Progress Section */}
                <Surface style={styles.card}>
                    <VStack space={"lg"}>
                        <VStack>
                            <Text style={styles.title}>{goal.goalName}</Text>
                            <Text style={styles.subtitle}>Target: {new Date(goal.targetDate).toLocaleDateString()}</Text>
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
                    </VStack>
                </Surface>

                <MenuSwitch
                    selectedValue={viewMenu}
                    onSelect={setViewMenu}
                    options={VIEW_MENU}
                />

                {/* Contribution Management Section */}
                {viewMenu === CONTRIBUTIONS_VIEW && <Surface style={styles.card}>
                    <VStack space="md">
                        <Text style={styles.sectionTitle}>Manage Contributions</Text>
                        <Text style={styles.sectionSubtitle}>Link or unlink investments to adjust goal progress.</Text>

                        {isLoadingLinkable ? (
                            <ListSkeleton />
                        ) : (
                            <VStack space="sm" className="mt-2">
                                {allOptions.length > 0 ? (
                                    allOptions.map((order: any) => {
                                        const isSelected = selectedOrderIds.includes(order.orderId);
                                        const amount = `${constants.CURRENCY_SYMBOL}${parseFloat(order.amount?.toString() || "0").toLocaleString()}`;

                                        return (
                                            <Pressable
                                                key={order.orderId}
                                                style={[styles.orderTile, isSelected && styles.orderTileSelected]}
                                                onPress={() => toggleSelection(order.orderId)}
                                            >
                                                <VStack style={{ flex: 1 }}>
                                                    <Text style={styles.orderFundName} numberOfLines={1}>
                                                        {order.fundName || "Mutual Fund Investment"}
                                                    </Text>
                                                    <HStack space="xs" className="items-center">
                                                        <Text style={styles.orderAmount}>{amount}</Text>
                                                        {order.isInitiallyLinked && (
                                                            <View style={styles.linkedBadge}>
                                                                <Text style={styles.linkedBadgeText}>Linked</Text>
                                                            </View>
                                                        )}
                                                    </HStack>
                                                </VStack>
                                                <MaterialCommunityIcons
                                                    name={isSelected ? "check-circle" : "circle-outline"}
                                                    size={24}
                                                    color={isSelected ? "#2563eb" : "#cbd5e1"}
                                                />
                                            </Pressable>
                                        );
                                    })
                                ) : (
                                    <Text style={styles.emptyText}>No linkable orders found.</Text>
                                )}
                            </VStack>
                        )}

                        <Button
                            className="mt-4"
                            size="lg"
                            onPress={handleUpdateContributions}
                            isDisabled={updateMutation.isPending}
                        >
                            <ButtonText>{updateMutation.isPending ? 'Updating...' : 'Update Goal Assignments'}</ButtonText>
                        </Button>
                    </VStack>
                </Surface>}
                {viewMenu === MEMORIES_VIEW && (
                    <VStack space="md">
                        <SectionHeader
                            title="Goal Timeline"
                            actionLabel="Add Memory"
                            onAction={() => router.push({ pathname: '/(memories)/add-memory', params: { goalId } } as any)}
                        />
                        <MemoryTimeline goalId={goalId} />
                    </VStack>
                )}
            </VStack>
        </ScrollView>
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
    },
    sectionSubtitle: {
        fontSize: 13,
        color: '#64748b',
        lineHeight: 18,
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
    orderTile: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 12,
        backgroundColor: '#fff',
    },
    orderTileSelected: {
        borderColor: '#2563eb',
        backgroundColor: '#f8fafc',
    },
    orderFundName: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: 2,
    },
    orderAmount: {
        fontSize: 13,
        color: '#64748b',
    },
    linkedBadge: {
        backgroundColor: '#f1f5f9',
        paddingHorizontal: 6,
        paddingVertical: 1,
        borderRadius: 4,
        marginLeft: 4,
    },
    linkedBadgeText: {
        fontSize: 10,
        color: '#475569',
        fontWeight: '600',
    },
    emptyText: {
        fontSize: 14,
        color: '#94a3b8',
        textAlign: 'center',
        fontStyle: 'italic',
        marginTop: 8,
    }
});