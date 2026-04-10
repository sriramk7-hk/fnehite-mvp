import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Surface } from "@/components/ui/surface";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Image } from "@/components/ui/image";
import { getR2PublicUrl } from '@/utils/upload';
import { InitialAvatar } from '../ui/InitialsAvatar';

interface VaultHeroProps {
  totalMilestones: number;
  description: string;
  memberProfiles: { id: string, name: string, profileImage?: string }[];
}

export const TheVaultHeroCard = ({
  totalMilestones = 0,
  description,
  memberProfiles = []
}: VaultHeroProps) => {

  // Show up to 3 avatars in the little pill
  const displayProfiles = memberProfiles.slice(0, 3);

  return (
    <Surface isGradient>
      <VStack space="md" className="p-6">
        <Text className="text-[#a0d2eb] text-[10px] font-bold uppercase tracking-widest mb-1">
          Family Memories
        </Text>

        <HStack space="sm" className="items-baseline">
          <Text className="text-white text-6xl font-bold font-heading -ml-1">
            {totalMilestones}
          </Text>
          <Text className="text-white/80 text-sm font-medium">Milestones Captured</Text>
        </HStack>

        <Text className="text-white/90 text-sm mt-2 leading-relaxed max-w-[85%]">
          {description}
        </Text>

        <HStack className="justify-end mt-4">
          <View className="bg-white/50 backdrop-blur-md px-3 py-2 rounded-2xl flex-row items-center border border-white/60">
            {displayProfiles.map((profile, index) => (
              <View
                key={profile.id}
                className={`rounded-full border-2 border-white`}
                style={{
                  marginLeft: index > 0 ? -10 : 0,
                  zIndex: 10 - index
                }}
              >
                {profile.profileImage ? (
                  <Image
                    source={{ uri: getR2PublicUrl(profile.profileImage) }}
                    className="w-10 h-10 rounded-full"
                    alt={profile.name}
                  />
                ) : (
                  <View className="w-10 h-10 rounded-full bg-gray-200 justify-center items-center">
                    <Text className="text-xs font-bold text-gray-500">{profile.name.charAt(0)}</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        </HStack>
      </VStack>
    </Surface>
  );
};
