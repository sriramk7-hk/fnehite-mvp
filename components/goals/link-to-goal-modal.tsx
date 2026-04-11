import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { Modal, ModalBackdrop, ModalContent, ModalHeader, ModalBody, ModalFooter, ModalCloseButton } from '@/components/ui/modal';
import { Heading } from '@/components/ui/heading';
import { Icon, CloseIcon } from '@/components/ui/icon';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { fetchGoals, goalKeys } from '@/api/goals';
import { useMembersStore } from '@/stores/membersStore';
import { ListSkeleton } from '@/components/ui/loader-skeleton';
import { NoData } from '@/components/ui/no-data';
import { CircularProgress } from '@/components/ui/CircularProgress';
import constants from '@/constants/constants';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface LinkToGoalModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (goal: any) => void;
    selectedGoalId?: string | null;
}

const getCategoryIcon = (category: string) => {
    switch (category) {
        case 'education': return '🎓';
        case 'vehicle': return '🚗';
        case 'home': return '🏠';
        case 'gadgets': return '🎮';
        case 'vacation': return '🏖️';
        default: return '⭐';
    }
};

export function LinkToGoalModal({ isOpen, onClose, onSelect, selectedGoalId }: LinkToGoalModalProps) {
    const currentMember = useMembersStore(s => s.currentMember);
    const [tempSelectedId, setTempSelectedId] = useState<string | null>(selectedGoalId || null);

    const { data: goalsResp, isLoading } = useQuery({
        queryKey: goalKeys.investorGoals(currentMember?.id || ''),
        queryFn: () => fetchGoals(currentMember?.id || ''),
        enabled: isOpen && !!currentMember?.id,
    });

    const goals = goalsResp?.goals || [];

    const handleConfirm = () => {
        const goal = goals.find((g: any) => g.goalId === tempSelectedId);
        if (goal) {
            onSelect(goal);
            onClose();
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="md">
            <ModalBackdrop />
            <ModalContent className="rounded-3xl p-6 bg-white">
                <ModalHeader className="border-b border-slate-100 pb-4 mb-4">
                    <VStack>
                        <Heading size="lg" className="text-slate-900">Link to Goal</Heading>
                        <Text className="text-slate-500 text-sm">Select a goal to fund with this investment</Text>
                    </VStack>
                    <ModalCloseButton>
                        <Icon as={CloseIcon} className="text-slate-400" />
                    </ModalCloseButton>
                </ModalHeader>

                <ModalBody style={{ maxHeight: 400 }}>
                    {isLoading ? (
                        <ListSkeleton />
                    ) : goals.length === 0 ? (
                        <NoData message="No active goals found." />
                    ) : (
                        <ScrollView showsVerticalScrollIndicator={false}>
                            <VStack space="md">
                                {goals.map((goal: any) => {
                                    const isSelected = tempSelectedId === goal.goalId;
                                    const percent = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100)) || 0;

                                    return (
                                        <Pressable
                                            key={goal.goalId}
                                            onPress={() => setTempSelectedId(goal.goalId)}
                                            style={[
                                                styles.goalItem,
                                                isSelected && styles.goalItemSelected
                                            ]}
                                        >
                                            <HStack className="items-center justify-between">
                                                <HStack space="md" className="items-center flex-1">
                                                    <View style={styles.iconCircle}>
                                                        <Text style={{ fontSize: 20 }}>{getCategoryIcon(goal.goalCategory)}</Text>
                                                    </View>
                                                    <VStack className="flex-1">
                                                        <Text style={styles.goalName} numberOfLines={1}>{goal.goalName}</Text>
                                                        <Text style={styles.goalTarget}>
                                                            Target: {constants.CURRENCY_SYMBOL}{goal.targetAmount.toLocaleString()}
                                                        </Text>
                                                    </VStack>
                                                </HStack>
                                                <HStack space="md" className="items-center">
                                                    <CircularProgress percent={percent} size={36} noText strokeWidth={4} />
                                                    <MaterialCommunityIcons
                                                        name={isSelected ? "check-circle" : "circle-outline"}
                                                        size={24}
                                                        color={isSelected ? "#2563eb" : "#cbd5e1"}
                                                    />
                                                </HStack>
                                            </HStack>
                                        </Pressable>
                                    );
                                })}
                            </VStack>
                        </ScrollView>
                    )}
                </ModalBody>

                <ModalFooter className="mt-6">
                    <Button variant="outline" action="secondary" onPress={onClose} className="flex-1">
                        <ButtonText>Cancel</ButtonText>
                    </Button>
                    <Button
                        onPress={handleConfirm}
                        isDisabled={!tempSelectedId}
                        className={`flex-1 ${!tempSelectedId ? 'bg-slate-300' : 'bg-blue-600'}`}
                    >
                        <ButtonText>Confirm</ButtonText>
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
}

const styles = StyleSheet.create({
    goalItem: {
        padding: 14,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#f1f5f9',
        backgroundColor: '#f8fafc',
    },
    goalItemSelected: {
        borderColor: '#bfdbfe',
        backgroundColor: '#eff6ff',
    },
    iconCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    goalName: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1e293b',
    },
    goalTarget: {
        fontSize: 12,
        color: '#64748b',
        marginTop: 2,
    }
});

import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
