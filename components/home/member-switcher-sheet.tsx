import React from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import {
  Actionsheet,
  ActionsheetBackdrop,
  ActionsheetContent,
  ActionsheetDragIndicator,
  ActionsheetDragIndicatorWrapper,
} from '@/components/ui/actionsheet';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Pressable } from '@/components/ui/pressable';
import { Image } from '@/components/ui/image';
import { InitialAvatar } from '@/components/ui/InitialsAvatar';
import { Member } from '@/data/members';
import { useMembersStore } from '@/stores';
import { getR2PublicUrl } from '@/utils/upload';
import { FINHITE_LIGHT } from '@/constants/theme';

interface MemberSwitcherSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MemberSwitcherSheet({ isOpen, onClose }: MemberSwitcherSheetProps) {
  const membersList = useMembersStore((s) => s.membersList);
  const currentMember = useMembersStore((s) => s.currentMember);
  const setCurrentMember = useMembersStore((s) => s.setCurrentMember);

  const handleSelect = (m: Member) => {
    setCurrentMember(m);
    onClose();
  };

  const handleAdd = () => {
    onClose();
    router.push('/(members)/add');
  };

  return (
    <Actionsheet isOpen={isOpen} onClose={onClose}>
      <ActionsheetBackdrop />
      <ActionsheetContent className="pb-8 px-4 bg-white rounded-t-3xl max-h-[85%]">
        <ActionsheetDragIndicatorWrapper>
          <ActionsheetDragIndicator />
        </ActionsheetDragIndicatorWrapper>

        <VStack space="xs" className="w-full mt-2 mb-3">
          <Text className="text-2xl font-bold text-typography-900">Whose future are we growing?</Text>
          <Text className="text-sm text-typography-600">Switch to see this member's portfolio, goals & memories.</Text>
        </VStack>

        <VStack space="sm" className="w-full pt-2">
          {(membersList ?? []).map((m) => {
            const isActive = currentMember?.id === m.id;
            return (
              <Pressable
                key={m.id}
                onPress={() => handleSelect(m)}
                style={[styles.row, isActive && styles.rowActive]}
              >
                <HStack space="md" className="items-center flex-1">
                  {m.profileImage ? (
                    <Image
                      source={{ uri: getR2PublicUrl(m.profileImage) }}
                      size="none"
                      style={{ width: 52, height: 52, borderRadius: 26 }}
                      alt={m.name}
                    />
                  ) : (
                    <InitialAvatar size={52} name={m.name || ''} />
                  )}
                  <VStack className="flex-1">
                    <HStack space="xs" className="items-center">
                      <Text className="text-lg font-semibold text-typography-900" numberOfLines={1}>
                        {m.name}
                      </Text>
                      {m.recordOnly && (
                        <View style={styles.recordOnlyChip}>
                          <Text className="text-[10px] font-semibold" style={{ color: FINHITE_LIGHT.primary }}>
                            RECORD ONLY
                          </Text>
                        </View>
                      )}
                    </HStack>
                    <Text className="text-xs text-typography-500" numberOfLines={1}>
                      ₹{(m.currentValue || 0).toLocaleString('en-IN')} · {m.isMember ? 'Member' : 'Head of Family'}
                    </Text>
                  </VStack>
                </HStack>
                {isActive && (
                  <View style={styles.check}>
                    <MaterialIcons name="check" size={14} color="#ffffff" />
                  </View>
                )}
              </Pressable>
            );
          })}

          <Pressable onPress={handleAdd} style={styles.addRow}>
            <HStack space="md" className="items-center">
              <View style={styles.addIconWrap}>
                <MaterialIcons name="person-add" size={20} color={FINHITE_LIGHT.primary} />
              </View>
              <Text className="text-base font-semibold text-typography-700">Add another member</Text>
            </HStack>
          </Pressable>
        </VStack>
      </ActionsheetContent>
    </Actionsheet>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 20,
    backgroundColor: FINHITE_LIGHT.surface,
    borderWidth: 2,
    borderColor: FINHITE_LIGHT.line,
  },
  rowActive: {
    borderColor: FINHITE_LIGHT.primary,
    backgroundColor: FINHITE_LIGHT.primarySoft,
  },
  check: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: FINHITE_LIGHT.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: FINHITE_LIGHT.line,
    marginTop: 4,
  },
  addIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: FINHITE_LIGHT.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordOnlyChip: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    backgroundColor: FINHITE_LIGHT.primarySoft,
  },
});
