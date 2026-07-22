import React from 'react';
import { View, RefreshControl, Pressable, StyleSheet } from "react-native";
import { ScreenLayout } from "@/components/ui/screen-layout";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from 'expo-router';
import { useMembersStore } from '@/stores';
import { FormSkeleton } from '@/components/ui/loader-skeleton';
import { useMessage } from '@/context/MessageContext';
import { TheVaultHeroCard } from '@/components/memories/vault-hero';
import { MemoryTimeline } from '@/components/memories/memory-timeline';
import { MemoryFilterTabs } from '@/components/memories/memory-filter-tabs';
import { useFamilyMemoriesOverview } from '@/hooks/useMemories';
import { MEMORY_FILTER, type MemoryFilter } from '@/enums/memory';
import { ACCENT_COLORS } from '@/constants/theme';

const PREVIEW_LIMIT = 5;

export default function TheVaultDashboard() {
    const router = useRouter();
    const { showMessage } = useMessage();
    const [refreshing, setRefreshing] = React.useState(false);
    const [filter, setFilter] = React.useState<MemoryFilter>(MEMORY_FILTER.ALL);

    const membersList = useMembersStore((s) => s.membersList);

    const {
        data: overviewResp,
        isLoading: isOverviewLoading,
        isError: isOverviewError,
        refetch: refetchOverview,
    } = useFamilyMemoriesOverview();

    const overview = overviewResp?.data;

    const onRefresh = React.useCallback(async () => {
        setRefreshing(true);
        try {
            await refetchOverview();
        } catch (e) {
        } finally {
            setRefreshing(false);
        }
    }, [refetchOverview]);

    React.useEffect(() => {
        if (isOverviewError) {
            showMessage({ type: 'error', message: 'Failed to load The Vault' });
        }
    }, [isOverviewError]);

    const memberProfiles = (overview?.memberProfiles ?? []).map((p) => ({
        id: p.id,
        name: p.name,
        profileImage: p.profileImage,
    }));

    const filterMembers = (membersList ?? []).map((m) => ({ id: m.id, name: m.name }));

    // When a member chip is active, offer a jump to that member's full spine timeline.
    const isMemberFilter =
        filter !== MEMORY_FILTER.ALL && filter !== MEMORY_FILTER.GOAL_WINS;
    const filteredMember = isMemberFilter
        ? (membersList ?? []).find((m) => m.id === filter)
        : null;

    const handleViewMemberTimeline = () => {
        if (!filteredMember) return;
        useMembersStore.getState().setCurrentMember(filteredMember as any);
        router.push('/(memories)/memories-timeline');
    };

    const handleAddMemory = () => router.push('/(memories)/add-memory');

    return (
        <ScreenLayout
            navbarPage
            className="pb-24 bg-[#f8fafc]"
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
            <VStack space="lg">
                {isOverviewLoading ? (
                    <View className="mt-4"><FormSkeleton /></View>
                ) : (
                    <TheVaultHeroCard
                        totalMilestones={overview?.totalMilestones ?? 0}
                        description={
                            overview?.description ??
                            "Your wealth is more than numbers. It's the moments you've built together."
                        }
                        memberProfiles={memberProfiles}
                        breakdown={overview?.byMember?.map((b) => ({ name: b.name, count: b.count }))}
                        thisYearCount={overview?.thisYearCount}
                    />
                )}

                <MemoryFilterTabs
                    members={filterMembers}
                    activeFilter={filter}
                    onChange={setFilter}
                />

                <MemoryTimeline
                    familyScope
                    filter={filter}
                    variant="flat"
                    limit={PREVIEW_LIMIT}
                />

                {filteredMember ? (
                    <Pressable style={styles.viewAllBtn} onPress={handleViewMemberTimeline}>
                        <Text style={styles.viewAllText}>
                            View {filteredMember.name}'s full timeline
                        </Text>
                        <Ionicons name="chevron-forward" size={16} color={ACCENT_COLORS.finhite_blue} />
                    </Pressable>
                ) : (
                    <Pressable style={styles.addBtn} onPress={handleAddMemory}>
                        <Ionicons name="add" size={18} color="#fff" />
                        <Text style={styles.addBtnText}>Capture a milestone</Text>
                    </Pressable>
                )}
            </VStack>
        </ScreenLayout>
    );
};

const styles = StyleSheet.create({
    viewAllBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginHorizontal: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        backgroundColor: '#ffffff',
    },
    viewAllText: {
        fontSize: 14,
        fontWeight: '600',
        color: ACCENT_COLORS.finhite_blue,
    },
    addBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 14,
        marginHorizontal: 16,
        borderRadius: 999,
        backgroundColor: '#0f172a',
    },
    addBtnText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '700',
    },
});
