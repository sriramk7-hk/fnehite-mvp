import React from 'react';
import { View } from 'react-native';
import { Surface } from "@/components/ui/surface";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Image } from "@/components/ui/image";
import { Pressable } from "@/components/ui/pressable";
import { getR2PublicUrl } from '@/utils/upload';
import { InitialAvatar } from '../ui/InitialsAvatar';
import { MemoryBigHighlight, MemorySmallTile, AddMemoryPlaceholder } from './memory-display-items';

interface VaultSectionProps {
    investorId: string;
    name: string;
    role: string;
    profileImage?: string;
    memoryCount: number;
    memories: any[]; // The top 2 memories
    onViewAll: () => void;
    onAddMemory: () => void;
}

export const MemberVaultSection = ({
    name,
    role,
    profileImage,
    memoryCount,
    memories,
    onViewAll,
    onAddMemory
}: VaultSectionProps) => {

    return (
        <Surface className="mb-6 rounded-2xl overflow-hidden shadow-sm border-0" themed={false}>
            {/* Header Area */}
            <HStack className="justify-between items-center p-5 bg-white">
                <HStack space="md" className="items-center flex-1">
                    {profileImage ? (
                        <Image 
                            source={{ uri: getR2PublicUrl(profileImage) }} 
                            className="w-12 h-12 rounded-xl" 
                            alt={name} 
                        />
                    ) : (
                        <InitialAvatar size={48} name={name || ""} />
                    )}
                    <VStack className="flex-1 justify-center">
                        <Text className="text-lg font-bold text-typography-900">{name}</Text>
                        <Text className="text-[10px] text-[#006e8c] font-bold tracking-widest uppercase mt-0.5">
                            {role} • {memoryCount} {memoryCount === 1 ? 'MEMORY' : 'MEMORIES'}
                        </Text>
                    </VStack>
                </HStack>
                {memoryCount > 0 && (
                    <Pressable onPress={onViewAll} className="px-3 py-2">
                        <Text className="text-xs font-bold text-[#1d4ed8]">View All</Text>
                    </Pressable>
                )}
            </HStack>

            {/* Gallery Area based on data */}
            <View className="px-5 pb-5 bg-white">
                {memoryCount === 0 ? (
                    <AddMemoryPlaceholder 
                        memberName={name.split(' ')[0]} 
                        onPress={onAddMemory} 
                    />
                ) : memories.length === 1 ? (
                    <MemoryBigHighlight 
                        memory={memories[0]} 
                        onPress={onViewAll} 
                    />
                ) : (
                    <HStack space="md" className="w-full">
                        {memories.slice(0, 2).map((mem, index) => (
                            <MemorySmallTile 
                                key={mem.id || index} 
                                memory={mem} 
                                onPress={onViewAll} 
                            />
                        ))}
                    </HStack>
                )}
            </View>
        </Surface>
    );
};
