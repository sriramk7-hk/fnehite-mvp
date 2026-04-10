import React from 'react';
import { View, Dimensions } from 'react-native';
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Image } from "@/components/ui/image";
import { Pressable } from "@/components/ui/pressable";
import { getR2PublicUrl } from '@/utils/upload';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// BIG HIGHLIGHT (Used when a member has only 1 top memory)
export const MemoryBigHighlight = ({ memory, onPress }: { memory: any, onPress: () => void }) => {
    return (
        <Pressable onPress={onPress}>
            <VStack space="sm" className="w-full">
                <View className="rounded-2xl overflow-hidden w-full bg-gray-900 shadow-sm relative">
                    <Image
                        source={{ uri: getR2PublicUrl(memory.image) }}
                        className="w-full h-64"
                        resizeMode="cover"
                        alt={memory.title}
                    />
                    {memory.goalName && (
                        <View className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/30">
                            <Text className="text-white text-[10px] font-bold">{memory.goalName}</Text>
                        </View>
                    )}
                </View>
                <VStack className="px-1 mt-1">
                    <Text className="text-base font-bold text-typography-900">{memory.title}</Text>
                    <Text className="text-xs text-typography-500 mt-1 line-clamp-2 leading-relaxed">
                        {memory.description} • {memory.date ? new Date(memory.date).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) : ''}
                    </Text>
                </VStack>
            </VStack>
        </Pressable>
    )
}

// SMALL TILE (Used in 2-column grids when member has multiple memories)
export const MemorySmallTile = ({ memory, onPress }: { memory: any, onPress: () => void }) => {
    return (
        <Pressable onPress={onPress} className="flex-1">
            <VStack space="sm" className="w-full">
                <View className="rounded-2xl overflow-hidden w-full bg-gray-900 shadow-sm aspect-square relative">
                    <Image
                        source={{ uri: getR2PublicUrl(memory.image) }}
                        className="w-full h-full"
                        resizeMode="cover"
                        alt={memory.title}
                    />
                </View>
                <VStack className="px-1 mt-1">
                    <Text className="text-sm font-bold text-typography-900 mt-1" numberOfLines={1}>{memory.title}</Text>
                    <Text className="text-[10px] text-typography-500 mt-0.5 line-clamp-2 leading-tight">
                        {memory.description}
                    </Text>
                </VStack>
            </VStack>
        </Pressable>
    )
}

// EMPTY STATE PLACEHOLDER (Used when a member has zero memories)
export const AddMemoryPlaceholder = ({ memberName, onPress }: { memberName: string, onPress: () => void }) => {
    return (
        <Pressable onPress={onPress}>
            <View className="bg-white rounded-2xl p-6 border border-gray-100 flex-row items-center shadow-sm">
                <View className="bg-[#e0f2fe] w-12 h-12 rounded-xl justify-center items-center mr-4">
                    <Ionicons name="add-circle" size={32} color="#0284c7" />
                </View>
                <VStack className="flex-1">
                    <Text className="text-sm font-bold text-typography-900">Add New Memory</Text>
                    <Text className="text-xs text-typography-500 mt-1">
                        Link a photo to {memberName}'s latest goal
                    </Text>
                </VStack>
            </View>
        </Pressable>
    )
}
