import React from 'react';
import { ScrollView, RefreshControl, View } from "react-native";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { FamilyMilestoneCard } from "@/components/goals/family-milestone-card";
import { InvestorGoalTile, InvestorGoalSummary } from "@/components/goals/investor-goal-tile";
import { VStack } from "@/components/ui/vstack";
import { useQuery } from '@tanstack/react-query';
import { fetchFamilyGoalsOverview, fetchInvestorsWithGoalsSummary, goalKeys } from '@/api/goals';
import { useRouter } from 'expo-router';
import { useMembersStore } from '@/stores';
import { ListSkeleton, FormSkeleton } from '@/components/ui/loader-skeleton';
import { useMessage } from '@/context/MessageContext';

export default function GoalsList() {
    const router = useRouter();
    const { showMessage } = useMessage();
    const [refreshing, setRefreshing] = React.useState(false);

    const { data: familyOverview, isLoading: isOverviewLoading, isError: isOverviewError, refetch: refetchOverview } = useQuery({
        queryKey: goalKeys.familyOverview(),
        queryFn: fetchFamilyGoalsOverview,
    });

    const { data: investorsSummary, isLoading: isSummaryLoading, isError: isSummaryError, refetch: refetchSummary } = useQuery({
        queryKey: goalKeys.investorsSummary(),
        queryFn: fetchInvestorsWithGoalsSummary,
    });

    const onRefresh = React.useCallback(async () => {
        setRefreshing(true);
        try {
            await Promise.all([refetchOverview(), refetchSummary()]);
        } catch (e) {
        } finally {
            setRefreshing(false);
        }
    }, [refetchOverview, refetchSummary]);

    React.useEffect(() => {
        if (isOverviewError || isSummaryError) {
            showMessage({ type: 'error', message: 'Failed to load goals dashboard' });
        }
    }, [isOverviewError, isSummaryError]);

    const handleMemberPress = async (investor: InvestorGoalSummary) => {
        let members = await useMembersStore.getState().getLocalMembersList()
        let member = members.find((m: any) => m.id === investor.investorId)
        if (member) {
            useMembersStore.getState().setCurrentMember(member as any);
            router.push(`/(goals)/member-goals-list`);
        } else {
            showMessage({ type: 'error', message: 'Member not found' })
        }
    };

    return (
        <ScreenLayout
            navbarPage
            className="pb-24"
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                />
            }
        >
            <VStack space="xl">
                {isOverviewLoading ? (
                    <View className="mx-4 mt-4"><FormSkeleton /></View>
                ) : familyOverview?.overview ? (
                    <FamilyMilestoneCard {...familyOverview.overview} />
                ) : null}

                <VStack space="md">
                    {isSummaryLoading ? (
                        <View className="mx-4"><ListSkeleton count={3} /></View>
                    ) : investorsSummary?.investors?.map((investor: InvestorGoalSummary) => (
                        <InvestorGoalTile
                            key={investor.investorId}
                            summary={investor}
                            onPress={() => handleMemberPress(investor)}
                        />
                    ))}
                </VStack>
            </VStack>
        </ScreenLayout>
    );
};