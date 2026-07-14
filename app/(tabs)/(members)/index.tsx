import React from 'react';
import { ScrollView, Pressable, View, RefreshControl } from "react-native";
import { VStack } from "@/components/ui/vstack";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { ThemedText } from "@/components/themed-text";
import { MembersListComponent } from "@/components/members/members-list";
import { Fab, FabIcon, FabLabel } from "@/components/ui/fab";
import { AddIcon } from "@/components/ui/icon";
import { useRouter } from "expo-router"
import { useQuery } from '@tanstack/react-query';
import { getInvestors, investorKeys } from '@/api/investors';
import { HStack } from "@/components/ui/hstack";
import CartBadge from "@/components/cart/cart-badge";

export default function MembersList() {
  const router = useRouter()
  const [refreshing, setRefreshing] = React.useState(false);
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: investorKeys.all,
    queryFn: getInvestors,
  });

  function handleNavigateAddMembers() {
    router.push("/(members)/add")
  }

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      await refetch();
    } catch (e) {
    } finally {
      setRefreshing(false);
    }
  }, [refetch]);

  return (
    <View className="flex-1 relative">
      <ScreenLayout
        refreshControl={
          <RefreshControl 
            refreshing={refreshing} 
            onRefresh={onRefresh} 
          />
        }
      >
        <VStack space="lg" className="pb-24">
          <HStack className="justify-between items-center">
            <ThemedText type="title" themed>Members List</ThemedText>
            <CartBadge hideWhenEmpty />
          </HStack>
          <MembersListComponent externalQuery={{ data, isLoading, isError, error, refetch }} />
        </VStack>
      </ScreenLayout>

      <Pressable className="absolute bottom-24 right-0">
        <Fab size="md" onPress={() => handleNavigateAddMembers()} placement="bottom right" isHovered={false} isDisabled={false} isPressed={false}>
          <FabIcon as={AddIcon} />
          <FabLabel>Add Member</FabLabel>
        </Fab>
      </Pressable>
    </View>
  );
}