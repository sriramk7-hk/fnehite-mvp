import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, User, Landmark } from 'lucide-react-native';

import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { ListRow } from '@/components/ui/list-row';
import { DashedAvatar } from '@/components/ui/dashed-avatar';
import { useMembersStore } from '@/stores/membersStore';
import { getR2PublicUrl } from '@/utils/upload';
import { investorKeys, fetchInvestorProfileCompletionStatus } from '@/api/investors';
import { ProfileCompletionBanner } from '@/components/members/profile-completion-banner';
import { VerificationStatusCard } from '@/components/members/verification-status-card';

const NAVY = '#0f2b46';
const ICON_TINT_BG = '#e0f7fa';
const ICON_TINT_FG = '#0f2b46';

function formatGrowingSince(dateStr?: string) {
  if (!dateStr) return 'GROWING SINCE —';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return 'GROWING SINCE —';
  const month = d.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const year = String(d.getFullYear()).slice(-2);
  return `GROWING SINCE ${month} '${year}`;
}

export default function ProfileHubScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams();
  const investorId = id as string;
  const currentMember = useMembersStore((s) => s.currentMember);

  const { data: profileStatus } = useQuery({
    queryKey: investorKeys.investorCompletionStatus(),
    queryFn: () => fetchInvestorProfileCompletionStatus(investorId),
    enabled: !!investorId,
  });
  const completion = profileStatus?.completion;
  const percentage = typeof completion?.percentage === 'number' ? completion.percentage : 100;
  const missingFields = completion?.missingFields || [];

  const profileImageUrl = currentMember?.profileImage ? getR2PublicUrl(currentMember.profileImage) : null;
  const name = currentMember?.name || (currentMember as any)?.userName || 'Member';
  const growingSince = formatGrowingSince((currentMember as any)?.createdAt);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
  };

  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.hero, { paddingTop: insets.top + 12 }]}>
          <View style={styles.heroTopRow}>
            <Pressable onPress={handleBack} style={styles.backBtn} hitSlop={8}>
              <ChevronLeft size={20} color={NAVY} />
            </Pressable>
            <Heading size="lg" style={styles.headerTitle}>
              Profile
            </Heading>
          </View>

          <VStack className="items-center" style={styles.heroCenter}>
            <DashedAvatar name={name} imageUrl={profileImageUrl} size={112} dashed={false} />
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.since}>{growingSince}</Text>
          </VStack>
        </View>

        <View style={styles.content}>
          {percentage < 100 && (
            <View style={styles.kycOverlap}>
              <ProfileCompletionBanner percentage={percentage} missingFields={missingFields} />
            </View>
          )}

          <VerificationStatusCard />

          <View style={styles.navGroup}>
            <ListRow
              icon={
                <View style={styles.iconCircle}>
                  <User size={18} color={ICON_TINT_FG} />
                </View>
              }
              label="Account details"
              subtitle="Personal info, PAN, contact"
              onPress={() => router.push(`/(members)/edit/${investorId}/account-details`)}
            />
            <View style={styles.navDivider} />
            <ListRow
              icon={
                <View style={styles.iconCircle}>
                  <Landmark size={18} color={ICON_TINT_FG} />
                </View>
              }
              label="Banks & AutoPay"
              subtitle="Linked accounts, mandates"
              onPress={() => router.push('/(bank-accounts)')}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  scrollContent: {
    paddingBottom: 96,
  },
  hero: {
    backgroundColor: NAVY,
    paddingHorizontal: 16,
    paddingBottom: 56,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#ffffff',
    fontWeight: '700',
  },
  heroCenter: {
    marginTop: 16,
    paddingBottom: 8,
  },
  name: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 12,
  },
  since: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: '700',
    marginTop: 4,
  },
  content: {
    paddingHorizontal: 16,
    gap: 14,
  },
  kycOverlap: {
    marginTop: -32,
  },
  navGroup: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  navDivider: {
    height: 1,
    backgroundColor: '#f1f5f9',
    marginHorizontal: 16,
  },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: ICON_TINT_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
