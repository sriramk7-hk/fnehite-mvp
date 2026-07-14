import React from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  User, Users, Landmark, FileText, FileIcon, ClipboardList,
  AlertCircle, XCircle,
} from 'lucide-react-native';

import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Surface } from '@/components/ui/surface';
import { BackHeader } from '@/components/ui/back-header';
import { ListRow } from '@/components/ui/list-row';
import { SectionLabel } from '@/components/ui/section-label';
import { CopyField } from '@/components/ui/copy-field';
import { THEME_COLORS } from '@/constants/theme';
import { useMembersStore } from '@/stores/membersStore';

export default function AccountDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const investorId = id as string;
  const currentMember = useMembersStore((s) => s.currentMember);

  const hasNominees = !!(currentMember as any)?.nominees?.length || !!(currentMember as any)?.nominee?.name;
  const uniqueClientCode = (currentMember as any)?.uniqueClientCode ?? null;
  const segments = (currentMember as any)?.segments ?? 'Mutual funds, BSE equity, NSE equity';

  const goToPersonalDetails = () => router.push(`/(members)/edit/${investorId}/personal-details`);
  const goToAddNominee = () => router.push(`/(members)/edit/${investorId}/nominees/add`);

  const confirmClose = () => {
    Alert.alert(
      'Close demat & trading account?',
      'This action cannot be undone.',
      [
        { text: 'Not now', style: 'cancel' },
        { text: 'Continue', style: 'destructive', onPress: () => { /* no-op */ } },
      ]
    );
  };

  return (
    <ScreenLayout className="pb-24">
      <VStack space="md">
        <BackHeader title="Account Details" />

        {/* YOUR DETAILS */}
        <SectionLabel title="Your Details" />
        <Surface className="rounded-xl overflow-hidden">
          <ListRow
            icon={<User size={20} color="#0f172a" />}
            label="Personal details"
            onPress={goToPersonalDetails}
          />
          <ListRow
            icon={<Users size={20} color="#0f172a" />}
            label="Nominees"
            subtitle={hasNominees ? undefined : 'Not added yet'}
            divider
            showChevron={hasNominees}
            onPress={hasNominees ? goToAddNominee : undefined}
            rightSlot={
              !hasNominees ? (
                <Pressable onPress={goToAddNominee} style={styles.addPill}>
                  <Text style={styles.addPillText}>Add nominees</Text>
                </Pressable>
              ) : undefined
            }
          />
        </Surface>

        {/* TRADING DETAILS */}
        <SectionLabel title="Trading Details" />
        <Surface className="rounded-xl overflow-hidden">
          <CopyField label="Unique Client Code" value={uniqueClientCode} copyable first />
          <CopyField label="Segments" value={segments} rightAction="chevron" onPress={() => { /* placeholder */ }} />
        </Surface>

        {/* DEMAT DETAILS */}
        <SectionLabel title="Demat Details" />
        <Surface className="rounded-xl overflow-hidden">
          <CopyField label="Demat Acc Number / BOID" value={(currentMember as any)?.dematAccountNumber} copyable first />
          <CopyField label="DP ID" value={(currentMember as any)?.dpId} copyable />
          <CopyField label="Depository Participant (DP)" value={(currentMember as any)?.dpName} copyable />
          <CopyField label="Depository Name" value={(currentMember as any)?.depositoryName} copyable />
          <CopyField label="Sell Authorisation" value={(currentMember as any)?.sellAuthorisation ?? 'eDIS'} rightAction="chevron" onPress={() => { /* placeholder */ }} />
        </Surface>

        {/* DOCUMENTS */}
        <SectionLabel title="Documents" />
        <Surface className="rounded-xl overflow-hidden">
          <ListRow
            icon={<ClipboardList size={20} color="#0f172a" />}
            label="Account related forms"
            subtitle="KYC, Account opening form"
            onPress={() => { /* placeholder */ }}
          />
          <ListRow
            icon={<FileText size={20} color="#0f172a" />}
            label="SEBI related documents"
            onPress={() => { /* placeholder */ }}
            divider
          />
          <ListRow
            icon={<FileIcon size={20} color="#0f172a" />}
            label="Risk Policy"
            onPress={() => { /* placeholder */ }}
            divider
          />
        </Surface>

        {/* MORE */}
        <SectionLabel title="More" />
        <Surface className="rounded-xl overflow-hidden">
          <ListRow
            icon={<AlertCircle size={20} color="#0f172a" />}
            label="Report suspicious activity"
            onPress={() => { /* placeholder */ }}
          />
          <ListRow
            icon={<XCircle size={20} color="#ef4444" />}
            label="Close demat & trading account"
            labelClassName="text-red-500"
            onPress={confirmClose}
            divider
            showChevron={false}
          />
        </Surface>
      </VStack>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  addPill: {
    backgroundColor: '#cffafe',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  addPillText: {
    color: THEME_COLORS[500],
    fontWeight: '700',
    fontSize: 13,
  },
  firstDivider: {
    height: 0,
  },
});
