import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { SectionHeader } from '@/components/ui/section-header';
import { MemberGoalsDetail } from '@/components/goals/member-goals-list';
import { NoData } from '@/components/ui/no-data';
import { useMembersStore } from '@/stores';

export default function GoalsList() {
  const router = useRouter();
  const currentMember = useMembersStore((s) => s.currentMember);

  const handleAddGoal = () => {
    router.push('/(goals)/add-member-goals');
  };

  if (!currentMember) {
    return (
      <ScreenLayout navbarPage className="pb-24">
        <View className="mt-8">
          <NoData message="Select a member from Home to see their goals." />
        </View>
      </ScreenLayout>
    );
  }

  return (
    <ScreenLayout navbarPage className="pb-24">
      <VStack space="lg">
        <SectionHeader
          title={`${currentMember.name}'s Goals`}
          actionLabel="Add Goal"
          onAction={handleAddGoal}
        />
        <MemberGoalsDetail />
      </VStack>
    </ScreenLayout>
  );
}
