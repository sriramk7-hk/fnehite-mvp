import React from 'react';
import { View, RefreshControl } from "react-native";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { VStack } from "@/components/ui/vstack";
import { useQuery } from '@tanstack/react-query';
import { fetchFamilyMemoriesOverview, fetchInvestorsWithMemoriesSummary, memoryKeys } from '@/api/memories';
import { useRouter } from 'expo-router';
import { useMembersStore } from '@/stores';
import { FormSkeleton, ListSkeleton } from '@/components/ui/loader-skeleton';
import { useMessage } from '@/context/MessageContext';
import { TheVaultHeroCard } from '@/components/memories/vault-hero';
import { MemberVaultSection } from '@/components/memories/member-vault-section';

export default function TheVaultDashboard() {
    const router = useRouter();
    const { showMessage } = useMessage();
    const [refreshing, setRefreshing] = React.useState(false);

    const { data: overviewData, isLoading: isOverviewLoading, isError: isOverviewError, refetch: refetchOverview } = useQuery({
        queryKey: memoryKeys.familyOverview(),
        queryFn: fetchFamilyMemoriesOverview,
    });

    const { data: summaryData, isLoading: isSummaryLoading, isError: isSummaryError, refetch: refetchSummary } = useQuery({
        queryKey: memoryKeys.investorsSummary(),
        queryFn: fetchInvestorsWithMemoriesSummary,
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
            showMessage({ type: 'error', message: 'Failed to load The Vault' });
        }
    }, [isOverviewError, isSummaryError]);

    const handleNavigateToTimeline = async (memberData: any) => {

        let members = await useMembersStore.getState().getLocalMembersList()
        let member = members.find((m: any) => m.id === memberData.investorId)
        if (member) {
            useMembersStore.getState().setCurrentMember(member as any);
            router.push(`/(memories)/memories-timeline`);
        } else {
            showMessage({ type: 'error', message: 'Member not found' })
        }
    };

    const handleAddMemory = async (memberData: any) => {

        let members = await useMembersStore.getState().getLocalMembersList()
        let member = members.find((m: any) => m.id === memberData.investorId)
        if (member) {
            useMembersStore.getState().setCurrentMember(member as any);
            router.push(`/(memories)/add-memory`);
        } else {
            showMessage({ type: 'error', message: 'Member not found' })
        }
    };

    // Extract avatars for the Hero card
    const memberProfiles = summaryData?.data?.map((m: any) => ({
        id: m.investorId,
        name: m.name,
        profileImage: m.profileImage
    })) || [];

    return (
        <ScreenLayout
            navbarPage
            className="pb-24 bg-[#f8fafc]" // Slight slate background for contrast against white cards
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                />
            }
        >
            <VStack space="xl">
                {isOverviewLoading ? (
                    <View className="mt-4"><FormSkeleton /></View>
                ) : overviewData?.data ? (
                    <TheVaultHeroCard
                        totalMilestones={overviewData.data.totalMilestones}
                        description={overviewData.data.description}
                        memberProfiles={memberProfiles}
                    />
                ) : null}

                <VStack space="md" className="mt-4">
                    {isSummaryLoading ? (
                        <View className=""><ListSkeleton count={3} /></View>
                    ) : summaryData?.data?.map((investor: any) => (
                        <MemberVaultSection
                            key={investor.investorId}
                            investorId={investor.investorId}
                            name={investor.name}
                            role={investor.role}
                            profileImage={investor.profileImage}
                            memoryCount={investor.memoryCount}
                            memories={investor.memories}
                            onViewAll={() => handleNavigateToTimeline(investor)}
                            onAddMemory={() => handleAddMemory(investor)}
                        />
                    ))}
                </VStack>
            </VStack>
        </ScreenLayout>
    );
};