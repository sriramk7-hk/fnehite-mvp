import React from 'react';
import { RefreshControl } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useFocusEffect, useRouter } from 'expo-router';
import { VStack } from '@/components/ui/vstack';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { GreetingsCard } from '@/components/home/greetings-card';
import MemberWealthSummary from '@/components/members/member-wealth-summary';
import { MemberQuickActions } from '@/components/members/quick-actions/member-quick-actions';
import { TopHoldingsCard } from '@/components/members/holdings/top-holdings-card';
import { MemberActivityCard } from '@/components/members/activity/member-activity-card';
import { MEMBER_ACTION, type MemberActionValue } from '@/enums/member-portfolio';
import { getInvestors, investorKeys } from '@/api/investors';
import { useMembersStore } from '@/stores';
import { useMemberPortfolioData } from '@/hooks/useMemberPortfolioData';
import { Member } from '@/data/members';

export default function HomeScreen() {
  const router = useRouter();
  const [refreshing, setRefreshing] = React.useState(false);
  const currentMember = useMembersStore((s) => s.currentMember);
  const setCurrentMember = useMembersStore((s) => s.setCurrentMember);
  const setMembersList = useMembersStore((s) => s.setMembersList);

  const investorsQuery = useQuery({
    queryKey: investorKeys.all,
    queryFn: getInvestors,
  });

  const { holdings, isHoldingsLoading, pendingOrders, sipOrders, transactions, refetch: refetchPortfolio } =
    useMemberPortfolioData();

  React.useEffect(() => {
    const members: Member[] = investorsQuery.data?.investors || [];
    if (!members.length) return;
    setMembersList(members);
    const active = useMembersStore.getState().currentMember;
    if (!active) {
      setCurrentMember(members[0]);
    } else {
      const refreshed = members.find((m) => m.id === active.id);
      if (refreshed) setCurrentMember(refreshed);
    }
  }, [investorsQuery.data, setMembersList, setCurrentMember]);

  useFocusEffect(
    React.useCallback(() => {
      investorsQuery.refetch();
    }, [investorsQuery.refetch])
  );

  const onRefresh = React.useCallback(async () => {
    setRefreshing(true);
    try {
      await Promise.all([investorsQuery.refetch(), refetchPortfolio()]);
    } finally {
      setRefreshing(false);
    }
  }, [investorsQuery.refetch, refetchPortfolio]);

  const handleAction = (action: MemberActionValue) => {
    switch (action) {
      case MEMBER_ACTION.ADD_INVESTMENT:
        router.push('/(investment)/select-fund');
        break;
      case MEMBER_ACTION.ADD_GOALS:
        router.push('/(goals)/add-member-goals');
        break;
      case MEMBER_ACTION.ADD_MEMORIES:
        router.push('/(memories)/add-memory');
        break;
      case MEMBER_ACTION.GIFT_FUNDS:
        break;
    }
  };

  return (
    <ScreenLayout
      navbarPage={true}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <VStack space="2xl" className="pt-2 pb-24">
        <GreetingsCard />
        {currentMember && (
          <>
            <MemberWealthSummary />
            <MemberQuickActions onAction={handleAction} />
            {holdings.length > 0 && (
              <TopHoldingsCard
                holdings={holdings}
                isLoading={isHoldingsLoading}
                onViewAll={() => router.push('/(portfolio)/portfolio-detail')}
              />
            )}
            <MemberActivityCard
              pendingOrders={pendingOrders}
              sipOrders={sipOrders}
              transactions={transactions}
            />
          </>
        )}
      </VStack>
    </ScreenLayout>
  );
}
