import React, { useState } from 'react';
import { View } from 'react-native';
import { Surface } from "@/components/ui/surface";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Pressable } from "@/components/ui/pressable";
import { InitialAvatar } from "../ui/InitialsAvatar";
import { ThemedText } from "../themed-text";
import constants from "@/constants/constants";
import { Ionicons } from '@expo/vector-icons';
import { getR2PublicUrl } from "@/utils/upload";
import { formatWithCommas } from "@/utils/util";
import { ProgressBar } from '@/components/ui/progress-bar';
import { useQuery } from '@tanstack/react-query';
import { fetchGoals, goalKeys } from '@/api/goals';
import { Spinner } from '@/components/ui/spinner';

export interface InvestorGoalSummary {
    investorId: string;
    name: string;
    profileImage?: string;
    totalGoals: number;
    totalInvested: number;
    totalCurrentValue: number;
    progress: number;
    insight: string;
}

interface InvestorGoalTileProps {
    summary: InvestorGoalSummary;
    onPress: () => void;
    onFirstGoal: () => void;
    onAddInvestment: (goal: any) => void;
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

export const InvestorGoalTile = ({ summary, onPress, onFirstGoal, onAddInvestment }: InvestorGoalTileProps) => {
    const [expanded, setExpanded] = useState(false);
    const hasGoals = (summary.totalGoals || 0) > 0;

    const gainPercent = summary.totalInvested > 0
        ? ((summary.totalCurrentValue - summary.totalInvested) / summary.totalInvested) * 100
        : 0;
    const positive = gainPercent >= 0;

    const { data: goalsResp, isLoading: isLoadingGoals } = useQuery({
        queryKey: goalKeys.investorGoals(summary.investorId),
        queryFn: () => fetchGoals(summary.investorId),
        enabled: expanded && hasGoals,
    });
    const goals = goalsResp?.goals || [];

    const renderAvatar = () => (
        summary.profileImage ? (
            <Image source={{ uri: getR2PublicUrl(summary.profileImage) }} size="none" style={{ width: 48, height: 48, borderRadius: 24 }} alt={summary.name} />
        ) : (
            <InitialAvatar size={48} name={summary.name || ""} />
        )
    );

    return (
        <Surface className="p-4">
            {/* Header row */}
            <Pressable onPress={onPress}>
                <HStack className="justify-between items-center">
                    <HStack space="md" className="items-center flex-1 pr-2">
                        {renderAvatar()}
                        <VStack className="flex-1">
                            <ThemedText type="subtitle" themed className="text-base font-bold">{summary.name}</ThemedText>
                            {hasGoals ? (
                                <Text className="text-xs text-typography-500 mt-0.5">
                                    {summary.totalGoals} {summary.totalGoals === 1 ? 'goal' : 'goals'} · {constants.CURRENCY_SYMBOL}{formatWithCommas(summary.totalInvested)} invested
                                </Text>
                            ) : (
                                <Text className="text-xs text-typography-500 mt-0.5">No goals yet</Text>
                            )}
                        </VStack>
                    </HStack>

                    {hasGoals ? (
                        <HStack space="sm" className="items-center">
                            <VStack className="items-end">
                                <Text className="text-base font-bold text-typography-900">
                                    {constants.CURRENCY_SYMBOL}{formatWithCommas(summary.totalCurrentValue)}
                                </Text>
                                <Text
                                    className="text-xs font-bold"
                                    style={{ color: positive ? '#16a34a' : '#dc2626' }}
                                >
                                    {positive ? '▲' : '▼'} {positive ? '+' : ''}{gainPercent.toFixed(1)}%
                                </Text>
                            </VStack>
                            <Pressable
                                onPress={() => setExpanded((e) => !e)}
                                className="p-1"
                                hitSlop={8}
                            >
                                <Ionicons
                                    name={expanded ? "chevron-up" : "chevron-down"}
                                    size={20}
                                    color="#9ca3af"
                                />
                            </Pressable>
                        </HStack>
                    ) : (
                        <Pressable
                            onPress={onFirstGoal}
                            className="rounded-full px-4 py-2 flex-row items-center"
                            style={{ backgroundColor: '#06b6d4' }}
                        >
                            <Ionicons name="add" size={16} color="#ffffff" />
                            <Text className="text-white font-semibold text-sm ml-1">First goal</Text>
                        </Pressable>
                    )}
                </HStack>
            </Pressable>

            {/* Expanded inline goals list */}
            {expanded && hasGoals && (
                <View className="mt-4 pt-4 border-t border-gray-100">
                    {isLoadingGoals ? (
                        <View className="py-2 items-center">
                            <Spinner size="small" />
                        </View>
                    ) : goals.length === 0 ? (
                        <Text className="text-xs text-typography-500 text-center py-2">No active goals</Text>
                    ) : (
                        <VStack space="md">
                            {goals.map((goal: any) => {
                                const percent = goal.targetAmount > 0
                                    ? Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100))
                                    : 0;
                                return (
                                    <HStack key={goal.goalId} space="sm" className="items-center">
                                        <Text className="text-base">{getCategoryIcon(goal.goalCategory)}</Text>
                                        <Text className="text-sm font-semibold text-typography-800 flex-1" numberOfLines={1}>
                                            {goal.goalName}
                                        </Text>
                                        <ProgressBar
                                            percent={percent}
                                            width={70}
                                            height={5}
                                            backgroundColor="#e0f7fa"
                                            fillColor="#06b6d4"
                                        />
                                        <Text className="text-xs font-bold text-typography-700 w-8 text-right">{percent}%</Text>
                                        <Pressable
                                            onPress={() => onAddInvestment(goal)}
                                            className="bg-[#e0f7fa] rounded-full w-7 h-7 items-center justify-center"
                                            hitSlop={4}
                                        >
                                            <Ionicons name="add" size={16} color="#06b6d4" />
                                        </Pressable>
                                    </HStack>
                                );
                            })}
                        </VStack>
                    )}
                </View>
            )}
        </Surface>
    );
};
