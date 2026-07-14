

import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, ScrollView, Platform } from 'react-native';
import { Surface } from '@/components/ui/surface';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { useMutation, useQuery } from '@tanstack/react-query';
import { createGoal, fetchLinkableOrders, goalKeys } from '@/api/goals';
import { useMembersStore } from '@/stores/membersStore';
import { useMessage } from '@/context/MessageContext';
import { useRouter } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import { FormSkeleton } from '@/components/ui/loader-skeleton';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Button, ButtonText } from '@/components/ui/button';
import constants from '@/constants/constants';
import { Input, InputField } from '@/components/ui/input';
import { useForm, Controller } from 'react-hook-form';
import { useGoalsStore } from '@/stores/goalsStore';
import { useEffect } from 'react';

interface GoalFormData {
    category: string;
    goalName: string;
    targetAmount: string;
    targetDate: Date;
    orderIds: string[];
}

const GOAL_CATEGORIES = [
    { key: 'education', label: 'Education', icon: '🎓' },
    { key: 'vehicle', label: 'Vehicle', icon: '🚗' },
    { key: 'home', label: 'Home', icon: '🏠' },
    { key: 'gadgets', label: 'Gadgets', icon: '🎮' },
    { key: 'vacation', label: 'Vacation', icon: '🏖️' },
    { key: 'other', label: 'Other', icon: '⭐' },
];

export function AddMemberGoal() {
    const [step, setStep] = useState(1);
    const [showDatePicker, setShowDatePicker] = useState(false);

    const { control, handleSubmit, setValue, watch, reset, formState } = useForm<GoalFormData>({
        defaultValues: {
            category: 'education',
            goalName: '',
            targetAmount: '',
            targetDate: new Date(),
            orderIds: []
        }
    });

    const draftGoal = useGoalsStore(s => s.draftGoal);
    const clearDraft = useGoalsStore(s => s.clear);
    const linkingOrderId = useGoalsStore(s => s.linkingOrderId);
    const setDraftGoal = useGoalsStore(s => s.setDraftGoal);
    const setIsFromGoalFlow = useGoalsStore(s => s.setIsFromGoalFlow);
    const setLinkingOrderId = useGoalsStore(s => s.setLinkingOrderId);

    useEffect(() => {
        if (draftGoal) {
            let updatedDraft = { ...draftGoal };
            let hasChanges = false;

            // If we just came back with a new SIP, merge it into the store's draft immediately
            if (linkingOrderId) {
                const currentOrderIds = updatedDraft.orderIds || [];
                if (!currentOrderIds.includes(linkingOrderId)) {
                    updatedDraft.orderIds = [...currentOrderIds, linkingOrderId];
                    hasChanges = true;
                }
                setLinkingOrderId(null);
            }

            if (hasChanges) {
                setDraftGoal(updatedDraft);
                return; // Let the next effect run handle the reset with fresh store data
            }

            reset({
                ...draftGoal,
                targetDate: new Date(draftGoal.targetDate),
                orderIds: draftGoal.orderIds || []
            });
            setStep(3);
        }
    }, [draftGoal, linkingOrderId]);



    const category = watch('category');
    const selectedOrderIds = watch('orderIds');

    const currentMember = useMembersStore(s => s.currentMember);
    const { showMessage } = useMessage();
    const router = useRouter();

    const { data: linkableOrdersResp, isLoading: isLoadingOrders } = useQuery({
        queryKey: goalKeys.linkableOrders(currentMember?.id || ''),
        queryFn: () => fetchLinkableOrders(currentMember?.id || ''),
        enabled: step === 3 && !!currentMember?.id,
    });

    const handleSuccess = () => {
        clearDraft()
        router.dismissAll()
    }

    const createMutation = useMutation({
        mutationFn: createGoal,
        onSuccess: () => {
            showMessage({ type: 'success', message: 'Goal created successfully!' });
            handleSuccess()
        },
        onError: (err: any) => {
            clearDraft();
            showMessage({ type: 'error', message: err.message || 'Failed to create goal' });
        }
    });

    const handleCreateNewSIP = () => {
        const formData = watch();
        setDraftGoal({
            ...formData,
            targetDate: formData.targetDate.toISOString()
        });
        setIsFromGoalFlow(true);
        router.push('/(investment)/select-fund');
    };

    const handleCreateNewLumpsum = () => {
        const formData = watch();
        setDraftGoal({
            ...formData,
            targetDate: formData.targetDate.toISOString()
        });
        setIsFromGoalFlow(true);
        router.push('/(investment)/select-fund');
    };

    const onSubmit = (data: GoalFormData) => {
        if (!data.goalName || !data.targetAmount) {
            showMessage({ type: 'error', message: 'Please provide a name and target amount.' });
            return;
        }

        createMutation.mutate({
            investorId: currentMember?.id,
            goalName: data.goalName,
            goalCategory: data.category,
            targetAmount: parseFloat(data.targetAmount.replace(/,/g, '')),
            targetDate: data.targetDate.toISOString(),
            orderIds: data.orderIds
        });
    };


    // Step 1: Select goal category
    const Step1 = () => (
        <Surface style={styles.card}>
            <VStack space="sm">
                <Text style={styles.stepLabel}>1 / 3</Text>
                <Text style={styles.title}>Let's Build a Dream!</Text>
            </VStack>
            <VStack space="xl" className="pt-2">
                <Text style={styles.subtitle}>What are you saving for?</Text>
                <Controller
                    control={control}
                    name="category"
                    render={({ field: { onChange, value } }) => (
                        <View style={styles.categoryGrid}>
                            {GOAL_CATEGORIES.map(cat => (
                                <Pressable
                                    key={cat.key}
                                    style={[styles.categoryBtn, value === cat.key && styles.categoryBtnActive]}
                                    onPress={() => onChange(cat.key)}
                                >
                                    <Text style={styles.categoryIcon}>{cat.icon}</Text>
                                    <Text style={styles.categoryLabel}>{cat.label}</Text>
                                </Pressable>
                            ))}
                        </View>
                    )}
                />
            </VStack>
            <VStack>
                <Button size="lg" onPress={() => setStep(2)}>
                    <ButtonText>Next</ButtonText>
                </Button>
            </VStack>
        </Surface>
    );

    // Step 2: Goal Identity and Targets
    const Step2 = () => (
        <Surface style={styles.card}>
            <VStack space="xl">
                <HStack space="md" className="items-center">
                    <View style={styles.numberBubble}>
                        <Text style={styles.numberBubbleText}>1</Text>
                    </View>
                    <Text style={styles.sectionTitle}>Goal Identity</Text>
                </HStack>
                <VStack space="sm" className="pl-12">
                    <Text style={styles.inputLabel}>Goal Name</Text>
                    <Controller
                        control={control}
                        name="goalName"
                        render={({ field: { onChange, value } }) => (
                            <Input style={styles.input}>
                                <InputField
                                    placeholder="e.g., Home Downpayment"
                                    value={value}
                                    onChangeText={onChange}
                                />
                            </Input>
                        )}
                    />
                </VStack>

                <HStack space="md" className="items-center mt-4">
                    <View style={styles.numberBubble}>
                        <Text style={styles.numberBubbleText}>2</Text>
                    </View>
                    <Text style={styles.sectionTitle}>Targets & Timeline</Text>
                </HStack>
                <VStack space="lg" className="pl-12">
                    <VStack space="sm">
                        <Text style={styles.inputLabel}>Target Amount</Text>
                        <Controller
                            control={control}
                            name="targetAmount"
                            render={({ field: { onChange, value } }) => (
                                <Input style={styles.input}>
                                    <InputField
                                        placeholder={`${constants.CURRENCY_SYMBOL} 0.00`}
                                        value={value}
                                        onChangeText={onChange}
                                        keyboardType="numeric"
                                    />
                                </Input>
                            )}
                        />
                    </VStack>
                    <VStack space="sm">
                        <Text style={styles.inputLabel}>Target Date</Text>
                        <Controller
                            control={control}
                            name="targetDate"
                            render={({ field: { onChange, value } }) => (
                                <>
                                    <Pressable onPress={() => setShowDatePicker(true)} style={styles.inputBox}>
                                        <Text style={styles.inputText}>
                                            {value.toLocaleDateString()}
                                        </Text>
                                        <MaterialCommunityIcons name="calendar-blank" size={20} color="#64748b" />
                                    </Pressable>
                                    {showDatePicker && (
                                        <DateTimePicker
                                            value={value}
                                            mode="date"
                                            display="default"
                                            onChange={(event, selectedDate) => {
                                                setShowDatePicker(Platform.OS === 'ios');
                                                if (selectedDate) onChange(selectedDate);
                                            }}
                                        />
                                    )}
                                </>
                            )}
                        />
                    </VStack>
                </VStack>

                <HStack className="mt-6" space="md">
                    <Button variant="outline" className="flex-1" onPress={() => setStep(1)}>
                        <ButtonText>Back</ButtonText>
                    </Button>
                    <Button className="flex-1" onPress={() => setStep(3)}>
                        <ButtonText>Next</ButtonText>
                    </Button>
                </HStack>
            </VStack>
        </Surface>
    );

    // Step 3: Link Orders
    const Step3 = () => (
        <Surface style={styles.card}>
            <VStack space="xl">
                <HStack space="md" className="items-center">
                    <View style={styles.numberBubble}>
                        <Text style={styles.numberBubbleText}>3</Text>
                    </View>
                    <Text style={styles.sectionTitle}>Funding Strategy</Text>
                </HStack>

                <VStack className="pl-12" space="md">
                    <Text style={styles.subtitle}>Link your existing successful orders to this goal.</Text>

                    <Pressable style={styles.addSIPBtn} onPress={handleCreateNewSIP}>
                        <HStack space="md" className="items-center">
                            <View style={styles.addSIPIconBox}>
                                <MaterialCommunityIcons name="plus" size={24} color="#2563eb" />
                            </View>
                            <VStack>
                                <Text style={styles.addSIPTitle}>Set up a new SIP</Text>
                                <Text style={styles.addSIPSub}>Create a new investment for this goal</Text>
                            </VStack>
                        </HStack>
                    </Pressable>

                    <Pressable style={styles.addSIPBtn} onPress={handleCreateNewLumpsum}>
                        <HStack space="md" className="items-center">
                            <View style={styles.addSIPIconBox}>
                                <MaterialCommunityIcons name="cash-multiple" size={24} color="#2563eb" />
                            </View>
                            <VStack>
                                <Text style={styles.addSIPTitle}>Set up a new lumpsum</Text>
                                <Text style={styles.addSIPSub}>Fund this goal with a one-time investment</Text>
                            </VStack>
                        </HStack>
                    </Pressable>

                    <Text style={[styles.subtitle, { marginTop: 10, fontWeight: '600' }]}>Recent Orders</Text>

                    {isLoadingOrders ? (
                        <FormSkeleton />
                    ) : linkableOrdersResp?.orders?.length > 0 ? (
                        <Controller
                            control={control}
                            name="orderIds"
                            render={({ field: { onChange, value } }) => (
                                <VStack>
                                    {linkableOrdersResp.orders.map((order: any, index: number) => {
                                        const isSelected = value.includes(order.orderId);
                                        const amount = `${constants.CURRENCY_SYMBOL}${parseFloat(order.amount?.toString() || "0").toLocaleString()}`

                                        const toggleOrder = () => {
                                            if (isSelected) {
                                                onChange(value.filter((id: string) => id !== order.orderId));
                                            } else {
                                                onChange([...value, order.orderId]);
                                            }
                                        };

                                        return (
                                            <Pressable
                                                key={index}
                                                style={[styles.orderTile, isSelected && styles.orderTileSelected]}
                                                onPress={toggleOrder}
                                            >
                                                <VStack style={{ flex: 1 }}>
                                                    <Text style={styles.orderFundName} numberOfLines={1}>
                                                        {order?.fundName || "Unknown Fund"}
                                                    </Text>
                                                    <Text style={styles.orderAmount}>
                                                        {order.isSIP ? `SIP: ${amount}/${order.sipFrequency}` : amount}
                                                    </Text>
                                                </VStack>
                                                <MaterialCommunityIcons
                                                    name={isSelected ? "check-circle" : "circle-outline"}
                                                    size={24}
                                                    color={isSelected ? "#2563eb" : "#cbd5e1"}
                                                />
                                            </Pressable>
                                        );
                                    })}
                                </VStack>
                            )}
                        />
                    ) : (
                        <View style={styles.emptyState}>
                            <Text style={styles.emptyStateText}>No unlinked orders available to link.</Text>
                        </View>
                    )}

                    <View style={styles.proInsightBox}>
                        <HStack space="md" className="items-center">
                            <MaterialCommunityIcons name="lightbulb-on" size={24} color="#2563eb" />
                            <VStack style={{ flex: 1 }}>
                                <Text style={styles.proInsightTitle}>Pro Insight</Text>
                                <Text style={styles.proInsightText}>
                                    Historically, goals spanning over 5 years benefit from an 80% equity allocation to outpace inflation.
                                </Text>
                            </VStack>
                        </HStack>
                    </View>
                </VStack>

                <HStack className="mt-4" space="md">
                    <Button variant="outline" className="flex-1" onPress={() => setStep(2)}>
                        <ButtonText>Back</ButtonText>
                    </Button>
                    <Button
                        className="flex-1"
                        onPress={handleSubmit(onSubmit)}
                        isDisabled={createMutation.isPending}
                    >
                        <ButtonText>Save Goal</ButtonText>
                    </Button>
                </HStack>
            </VStack>
        </Surface>
    );

    return (
        <ScrollView>
            {step === 1 && <Step1 />}
            {step === 2 && <Step2 />}
            {step === 3 && <Step3 />}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 18,
        padding: 20,
        backgroundColor: '#fff',
    },
    stepLabel: {
        fontSize: 13,
        color: '#64748b',
        fontWeight: '600',
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
        color: '#0f172a',
    },
    subtitle: {
        fontSize: 15,
        color: '#475569',
    },
    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    categoryBtn: {
        width: '47%',
        aspectRatio: 1.1,
        backgroundColor: '#f8fafc',
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    categoryBtnActive: {
        borderColor: '#3b82f6',
        backgroundColor: '#eff6ff',
    },
    categoryIcon: {
        fontSize: 34,
        marginBottom: 8,
    },
    categoryLabel: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1e293b',
    },
    numberBubble: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#dbeafe',
        alignItems: 'center',
        justifyContent: 'center',
    },
    numberBubbleText: {
        color: '#1d4ed8',
        fontWeight: 'bold',
        fontSize: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#0f172a',
    },
    inputLabel: {
        fontSize: 13,
        color: '#334155',
        fontWeight: '600',
    },
    input: {
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 10,
        height: 50,
        fontSize: 15,
        backgroundColor: '#f8fafc',
    },
    inputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 10,
        padding: 12,
        backgroundColor: '#f8fafc',
    },
    inputText: {
        fontSize: 15,
        color: '#0f172a',
    },
    orderTile: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 12,
        marginBottom: 10,
        backgroundColor: '#fff',
    },
    orderTileSelected: {
        borderColor: '#2563eb',
        backgroundColor: '#f8fafc',
    },
    orderFundName: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: 4,
    },
    orderAmount: {
        fontSize: 14,
        color: '#64748b',
    },
    emptyState: {
        padding: 20,
        backgroundColor: '#f8fafc',
        borderRadius: 12,
        alignItems: 'center',
    },
    emptyStateText: {
        color: '#94a3b8',
        fontSize: 14,
    },
    proInsightBox: {
        backgroundColor: '#eff6ff',
        borderRadius: 12,
        padding: 16,
        marginTop: 10,
    },
    proInsightTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1e3a8a',
        marginBottom: 4,
    },
    proInsightText: {
        fontSize: 13,
        color: '#1e40af',
        lineHeight: 18,
    },
    addSIPBtn: {
        backgroundColor: '#f1f5f9',
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 14,
        padding: 16,
        borderStyle: 'dashed',
    },
    addSIPIconBox: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    addSIPTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1e293b',
    },
    addSIPSub: {
        fontSize: 13,
        color: '#64748b',
        width: '80%',
    }
});
