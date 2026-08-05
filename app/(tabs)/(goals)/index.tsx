import React from 'react';
import { View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useQueryClient } from '@tanstack/react-query';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { MemberGoalsDetail } from '@/components/goals/member-goals-list';
import { NoData } from '@/components/ui/no-data';
import { useMembersStore } from '@/stores';
import { goalKeys } from '@/api/goals';

export default function GoalsList() {
  const currentMember = useMembersStore((s) => s.currentMember);
  const queryClient = useQueryClient();

  // Goal `currentAmount` is credited asynchronously by the `MF_PURCHASE_SUCCESSFUL` webhook.
  // Refetch on focus so the user returning from the payment flow sees the credited amount
  // as soon as the webhook has landed.
  useFocusEffect(
    React.useCallback(() => {
      queryClient.invalidateQueries({ queryKey: goalKeys.all });
    }, [queryClient])
  );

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
        <Text className="text-2xl font-extrabold text-typography-900">
          {currentMember.name}'s Dreams
        </Text>
        <MemberGoalsDetail />
      </VStack>
    </ScreenLayout>
  );
}
