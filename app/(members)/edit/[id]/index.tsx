import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { User, Landmark, Headphones } from 'lucide-react-native';

import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { Surface } from '@/components/ui/surface';
import { BackHeader } from '@/components/ui/back-header';
import { ListRow } from '@/components/ui/list-row';
import { DashedAvatar } from '@/components/ui/dashed-avatar';
import { useMembersStore } from '@/stores/membersStore';
import { getR2PublicUrl } from '@/utils/upload';
import { investorKeys, fetchInvestorProfileCompletionStatus } from '@/api/investors';
import { ProfileCompletionBanner } from '@/components/members/profile-completion-banner';

function formatGrowingSince(dateStr?: string) {
  if (!dateStr) return "GROWING SINCE —";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "GROWING SINCE —";
  const month = d.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const year = String(d.getFullYear()).slice(-2);
  return `GROWING SINCE ${month} '${year}`;
}

export default function ProfileHubScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const investorId = id as string;
  const currentMember = useMembersStore((s) => s.currentMember);

  const { data: profileStatus } = useQuery({
    queryKey: investorKeys.investorCompletionStatus(),
    queryFn: () => fetchInvestorProfileCompletionStatus(investorId),
    enabled: !!investorId,
  });
  const completion = profileStatus?.completion;
  const percentage = completion?.percentage || 100;
  const missingFields = completion?.missingFields || [];

  const profileImageUrl = currentMember?.profileImage ? getR2PublicUrl(currentMember.profileImage) : null;
  const name = currentMember?.name || (currentMember as any)?.userName || 'Member';
  const growingSince = formatGrowingSince((currentMember as any)?.createdAt);

  return (
    <ScreenLayout className="pb-24">
      <VStack space="lg">
        <BackHeader title="Profile" />

        {percentage < 100 && (
          <ProfileCompletionBanner percentage={percentage} missingFields={missingFields} />
        )}

        <VStack space="sm" className="items-center" style={styles.headerBlock}>
          <DashedAvatar name={name} imageUrl={profileImageUrl} size={112} dashed />
          <Heading size="xl" style={styles.name}>
            {name}
          </Heading>
          <Text style={styles.since}>{growingSince}</Text>
        </VStack>

        <Surface className="rounded-xl overflow-hidden">
          <ListRow
            icon={<User size={20} color="#0f172a" />}
            label="Account details"
            onPress={() => router.push(`/(members)/edit/${investorId}/account-details`)}
          />
          <ListRow
            icon={<Landmark size={20} color="#0f172a" />}
            label="Banks & AutoPay"
            onPress={() => router.push('/(bank-accounts)')}
            divider
          />
          <ListRow
            icon={<Headphones size={20} color="#0f172a" />}
            label="Customer support 24x7"
            onPress={() => { /* placeholder */ }}
            divider
          />
        </Surface>
      </VStack>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  headerBlock: {
    paddingVertical: 12,
  },
  name: {
    color: '#0f172a',
    fontWeight: '800',
    marginTop: 8,
  },
  since: {
    color: '#94a3b8',
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: '700',
    marginTop: 2,
  },
});
