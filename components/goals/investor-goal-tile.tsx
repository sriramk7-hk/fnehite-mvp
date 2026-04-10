import React from 'react';
import { View } from 'react-native';
import { Surface } from "@/components/ui/surface";
import { Image } from "@/components/ui/image";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Pressable } from "@/components/ui/pressable";
import { InitialAvatar } from "../ui/InitialsAvatar";
import { ThemedText } from "../themed-text";
import constants from "@/constants/constants"
import { Ionicons, Octicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { getR2PublicUrl } from "@/utils/upload";
import { formatWithCommas } from "@/utils/util";
import { ProgressBar } from '@/components/ui/progress-bar';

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
}

export const InvestorGoalTile = ({ summary, onPress }: InvestorGoalTileProps) => {

    const progressPercent = Math.min(summary.progress || 0, 100).toFixed(0);

    console.log(summary.profileImage)

    return (
        <Pressable onPress={onPress}>
            <Surface className="p-5">

                {/* Header: User Info & Chevron */}
                <HStack className="justify-between items-center mb-6">
                    <HStack space="md" className="items-center">
                        {summary.profileImage ? (
                            <Image source={{ uri: getR2PublicUrl(summary.profileImage) }} size="sm" className="rounded-full w-12 h-12" alt={summary.name} />
                        ) : (
                            <InitialAvatar size={48} name={summary.name || ""} />
                        )}
                        <VStack>
                            <ThemedText type="subtitle" themed className="text-lg font-bold">{summary.name}</ThemedText>
                            <HStack space="xs" className="items-center mt-1">
                                <Octicons name="goal" size={12} color="#6b7280" />
                                <Text className="text-xs text-typography-500 font-medium">{summary.totalGoals} Goals</Text>
                            </HStack>
                        </VStack>
                    </HStack>
                    <View className="bg-gray-50 p-2 rounded-xl">
                        <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
                    </View>
                </HStack>

                {/* Stats Row */}
                <HStack className="justify-between mb-6">
                    <VStack>
                        <Text className="text-[10px] font-bold text-typography-500 tracking-widest uppercase mb-1">Invested</Text>
                        <Text className="text-sm font-semibold">{constants.CURRENCY_SYMBOL}{formatWithCommas(summary.totalInvested)}</Text>
                    </VStack>
                    <VStack className="items-end">
                        <Text className="text-[10px] font-bold text-typography-500 tracking-widest uppercase mb-1">Current Value</Text>
                        <Text className="text-sm font-semibold text-[#006e8c]">{constants.CURRENCY_SYMBOL}{formatWithCommas(summary.totalCurrentValue)}</Text>
                    </VStack>
                </HStack>

                {/* Progress Bar */}
                <VStack space="xs" className="mb-6">
                    <HStack className="justify-between items-center mb-1">
                        <Text className="text-xs text-typography-600 font-medium">Goal Progress</Text>
                        <Text className="text-xs font-bold text-[#008f88]">{progressPercent}%</Text>
                    </HStack>
                    <ProgressBar backgroundColor='#dcf2f1' fillColor='#008f88' percent={Number(progressPercent)} />
                </VStack>

                {/* Insight Box */}
                <View className="bg-[#f8f9fa] rounded-xl p-3 flex-row items-center border border-gray-100">
                    <MaterialCommunityIcons name="lightbulb-outline" size={18} color="#b45309" className="mr-3" />
                    <Text className="text-xs text-typography-600 flex-1 ml-2 font-medium" numberOfLines={2}>
                        {summary.insight}
                    </Text>
                </View>

            </Surface>
        </Pressable>
    );
};
