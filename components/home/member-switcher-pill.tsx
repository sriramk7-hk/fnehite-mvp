import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { HStack } from '@/components/ui/hstack';
import { Image } from '@/components/ui/image';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import { useMembersStore } from '@/stores';
import { getR2PublicUrl } from '@/utils/upload';
import { FINHITE_LIGHT } from '@/constants/theme';
import { MemberSwitcherSheet } from './member-switcher-sheet';

export function MemberSwitcherPill() {
  const router = useRouter();
  const currentMember = useMembersStore((s) => s.currentMember);
  const membersList = useMembersStore((s) => s.membersList);
  const [isOpen, setIsOpen] = useState(false);

  const displayMember = currentMember ?? membersList[0] ?? null;
  const label = displayMember?.name?.split(' ')[0] ?? 'Select';

  const handleAvatarPress = () => {
    const target = currentMember ?? membersList?.[0];
    if (target) {
      router.push(`/(members)/edit/${target.id}`);
    } else {
      router.push('/(members)/add');
    }
  };

  const handleChevronPress = () => {
    setIsOpen(true);
  };

  return (
    <>
      <View style={styles.pill}>
        <Pressable onPress={handleAvatarPress} style={styles.avatarPress} hitSlop={6}>
          <HStack space="sm" className="items-center">
            {displayMember?.profileImage ? (
              <Image
                source={{ uri: getR2PublicUrl(displayMember.profileImage) }}
                size="none"
                style={{ width: 34, height: 34, borderRadius: 17 }}
                alt={displayMember.name}
              />
            ) : (
              <InitialAvatar size={34} name={displayMember?.name || 'Select'} />
            )}
            <Text style={styles.label} numberOfLines={1}>
              {label}
            </Text>
          </HStack>
        </Pressable>
        <View style={styles.divider} />
        <Pressable onPress={handleChevronPress} style={styles.chevronPress} hitSlop={10}>
          <MaterialIcons name="expand-more" size={20} color={FINHITE_LIGHT.ink} />
        </Pressable>
      </View>
      <MemberSwitcherSheet isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: FINHITE_LIGHT.surface,
    borderWidth: 1,
    borderColor: FINHITE_LIGHT.line,
    borderRadius: 999,
    paddingLeft: 4,
    paddingRight: 4,
    paddingVertical: 4,
  },
  avatarPress: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
  },
  divider: {
    width: 1,
    alignSelf: 'stretch',
    marginVertical: 6,
    marginHorizontal: 2,
    backgroundColor: FINHITE_LIGHT.line,
  },
  chevronPress: {
    paddingLeft: 8,
    paddingRight: 6,
    paddingVertical: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: FINHITE_LIGHT.ink,
    maxWidth: 90,
  },
});
