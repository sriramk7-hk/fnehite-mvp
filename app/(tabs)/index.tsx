import React from 'react';
import { VStack } from '@/components/ui/vstack';
import { ScreenLayout } from '@/components/ui/screen-layout';
import HomeCard from '@/components/home/home-card';
import { MembersListComponent } from '@/components/members/members-list';
import { RefreshControl } from 'react-native';
import { GreetingsCard } from '@/components/home/greetings-card';
import { fetchStats, getInvestors, investorKeys } from "@/api/investors";
import { useQuery } from '@tanstack/react-query';
import { useFocusEffect } from 'expo-router';

export default function HomeScreen() {

  const [refreshing, setRefreshing] = React.useState(false);

  const { data, refetch: refetchStats } = useQuery({
    queryKey: investorKeys.stats(),
    queryFn: fetchStats
  });

  const investorsQuery = useQuery({
    queryKey: investorKeys.all,
    queryFn: getInvestors,
  });

  useFocusEffect(
    React.useCallback(() => {
      refetchStats();
    }, [refetchStats])
  );

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      await Promise.all([refetchStats(), investorsQuery.refetch()]);
    } catch (e) {
    } finally {
      setRefreshing(false);
    }
  }, [refetchStats, investorsQuery.refetch]);

  return (
    <ScreenLayout
      navbarPage={true}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <VStack space="2xl" className="pt-2 pb-24">
        <GreetingsCard />
        <HomeCard
          currentValue={data?.stats?.totalCurrentValue || 0}
          xirr={data?.stats?.totalXirr}
          totalAssets={data?.stats?.totalInvestments || 0}
          totalMembers={data?.stats?.totalInvestors || 0}
          fundChanges={data?.stats?.change || 0}
          percentage={data?.stats?.percentChange || 0}
        />
        <MembersListComponent externalQuery={investorsQuery} />
      </VStack>
    </ScreenLayout>
  );
}
