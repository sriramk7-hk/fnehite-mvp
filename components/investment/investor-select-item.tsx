import React from 'react';
import { Pressable } from '@/components/ui/pressable';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import { Image } from '@/components/ui/image';
import { getR2PublicUrl } from '@/utils/upload';
import { Entypo } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { THEME_COLORS } from '@/constants/theme';
import { Member } from '@/data/members';

interface InvestorSelectItemProps {
  member: Member;
  isSelected: boolean;
  onSelect: (member: Member) => void;
}

export const InvestorSelectItem = ({ member, isSelected, onSelect }: InvestorSelectItemProps) => {
  // Determine role. Fallbacks mapping
  const role = member.isMember ? "Co-Investor" : "Head of Family"; // Approximation since role is not strictly typed in Member interface

  return (
    <Pressable
      onPress={() => onSelect(member)}
      className={`mb-3 p-4 rounded-2xl flex-row items-center justify-between ${isSelected ? ' bg-gray-200' : ' bg-background-50'
        }`}
    >
      <HStack className="items-center gap-4 flex-1">
        <View className="relative">
          {member.profileImage ? (
            <Image
              source={{ uri: getR2PublicUrl(member.profileImage) }}
              size="md"
              className="rounded-2xl w-14 h-14"
              alt={member.name}
            />
          ) : (
            <InitialAvatar size={56} name={member.name || ""} className="rounded-2xl" />
          )}
          {isSelected && (
            <View style={styles.active} className="absolute -bottom-1 -right-1 rounded-full border-2 border-white p-[2px]">
              {/* Checkmark or shield icon as per design */}
              <View style={styles.active} className="w-3 h-3 rounded-full" />
            </View>
          )}
        </View>

        <VStack>
          <Text className="text-lg font-semibold text-typography-900">{member.name}</Text>
          <Text className="text-sm font-medium text-typography-500">{role}</Text>
        </VStack>
      </HStack>

      <Entypo name="chevron-right" size={24} color={THEME_COLORS[500]} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  active: {
    backgroundColor: THEME_COLORS[500]
  }
})