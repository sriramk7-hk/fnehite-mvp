import React from 'react';
import { ScrollView, RefreshControl, View } from "react-native";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { FamilyMilestoneCard } from "@/components/goals/family-milestone-card";
import { InvestorGoalTile, InvestorGoalSummary } from "@/components/goals/investor-goal-tile";
import { VStack } from "@/components/ui/vstack";
import { useQuery } from '@tanstack/react-query';
import { fetchFamilyGoalsOverview, fetchInvestorsWithGoalsSummary, goalKeys } from '@/api/goals';
import { useRouter } from 'expo-router';
import { useMembersStore, useGoalsStore } from '@/stores';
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

    const resolveMember = async (investorId: string) => {
        const members = await useMembersStore.getState().getLocalMembersList();
        return members.find((m: any) => m.id === investorId);
    };

    const handleMemberPress = async (investor: InvestorGoalSummary) => {
        const member = await resolveMember(investor.investorId);
        if (member) {
            useMembersStore.getState().setCurrentMember(member as any);
            router.push(`/(goals)/member-goals-list`);
        } else {
            showMessage({ type: 'error', message: 'Member not found' });
        }
    };

    const handleFirstGoal = async (investor: InvestorGoalSummary) => {
        const member = await resolveMember(investor.investorId);
        if (member) {
            useMembersStore.getState().setCurrentMember(member as any);
            useGoalsStore.getState().clear();
            router.push(`/(goals)/add-member-goals`);
        } else {
            showMessage({ type: 'error', message: 'Member not found' });
        }
    };

    const handleAddInvestment = async (investor: InvestorGoalSummary, goal: any) => {
        const member = await resolveMember(investor.investorId);
        if (member) {
            useMembersStore.getState().setCurrentMember(member as any);
            useGoalsStore.getState().setPreselectedGoalIdForInvestment(goal.goalId);
            router.push('/(investment)/select-fund');
        } else {
            showMessage({ type: 'error', message: 'Member not found' });
        }
    };

    const investors: InvestorGoalSummary[] = investorsSummary?.investors ?? [];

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
                    <FamilyMilestoneCard
                        {...familyOverview.overview}
                        totalMembers={investors.length}
                    />
                ) : null}

                <VStack space="md">
                    {isSummaryLoading ? (
                        <View className="mx-4"><ListSkeleton count={3} /></View>
                    ) : investors.map((investor) => (
                        <InvestorGoalTile
                            key={investor.investorId}
                            summary={investor}
                            onPress={() => handleMemberPress(investor)}
                            onFirstGoal={() => handleFirstGoal(investor)}
                            onAddInvestment={(goal) => handleAddInvestment(investor, goal)}
                        />
                    ))}
                </VStack>
            </VStack>
        </ScreenLayout>
    );
};
