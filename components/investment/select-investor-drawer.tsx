import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Actionsheet, ActionsheetBackdrop, ActionsheetContent, ActionsheetDragIndicator, ActionsheetDragIndicatorWrapper, ActionsheetScrollView } from '@/components/ui/actionsheet';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { Button, ButtonText } from '@/components/ui/button';
import { InvestorSelectItem } from './investor-select-item';
import { Member } from '@/data/members';
import { Pressable } from '@/components/ui/pressable';
import { HStack } from '@/components/ui/hstack';
import { Entypo, MaterialIcons } from '@expo/vector-icons';
import { useMembersStore } from '@/stores';
import { router } from 'expo-router';
import { THEME_COLORS } from '@/constants/theme';

interface SelectInvestorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SelectInvestorDrawer = ({ isOpen, onClose }: SelectInvestorDrawerProps) => {
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [members, setmembers] = useState<Member[]>([])


  useEffect(() => {
    LoadInvestors()
  }, [])

  const LoadInvestors = async () => {
    let members = await useMembersStore.getState().getLocalMembersList()
    console.log("MEMBERS", members)
    setmembers(members)
  }

  const handleProceed = () => {
    if (selectedMember) {
      useMembersStore.getState().setCurrentMember(selectedMember);
      onClose();
      router.push(`/(investment)/select-fund`);
    }
  };

  const handleAddFamilyMember = () => {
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

        <View className="w-full flex-row justify-between items-center mt-2 mb-1">
          <VStack space="xs">
            <Text className="text-2xl font-bold text-typography-900">Select Investor</Text>
            <Text className="text-sm text-typography-600">Choose who is making this investment.</Text>
          </VStack>
          <Pressable onPress={onClose} className="bg-background-100 p-2 rounded-xl">
            <Entypo name="cross" size={20} color="#374151" />
          </Pressable>
        </View>


        <VStack space="md" className='w-full pt-4'>
          {members.map((member) => {
            return (
              <InvestorSelectItem
                key={member.id}
                member={member}
                isSelected={selectedMember?.id === member.id}
                onSelect={setSelectedMember}
              />
            )
          })}

          <Pressable
            onPress={handleAddFamilyMember}
            className="mt-2 mb-4 p-4 rounded-2xl flex-row items-center justify-center border-2 border-dashed border-typography-200 bg-background-50"
          >
            <HStack space="md" className="items-center">
              <View className="bg-typography-100 p-2 rounded-lg">
                <MaterialIcons name="person-add" size={20} color="#4b5563" />
              </View>
              <Text className="text-lg font-medium text-typography-700">Add new family member</Text>
            </HStack>
          </Pressable>
        </VStack>


        <View className="w-full">
          <Button
            size="xl"
            variant="solid"
            action="primary"
            style={styles.buttonStyle}
            onPress={handleProceed}
            isDisabled={!selectedMember}
          >
            <ButtonText className="text-white font-semibold">Proceed to Investment</ButtonText>
          </Button>
        </View>
      </ActionsheetContent>
    </Actionsheet>
  );
};

const styles = StyleSheet.create({
  buttonStyle: {
    backgroundColor: THEME_COLORS[500],
    borderRadius: 16,
    width: "100%"
  }
})