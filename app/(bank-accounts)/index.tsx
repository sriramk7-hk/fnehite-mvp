import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { BackHeader } from '@/components/ui/back-header';
import { BankTile } from '@/components/bank-accounts/bank-tile';
import { AddBankTile } from '@/components/bank-accounts/add-bank-tile';
import { NoData } from '@/components/ui/no-data';
import { useMembersStore } from '@/stores/membersStore';

export default function BanksAndAutoPayScreen() {
  const router = useRouter();
  const currentMember = useMembersStore((s) => s.currentMember);
  const banks = currentMember?.banks || [];

  return (
    <ScreenLayout className="pb-24">
      <VStack space="lg">
        <BackHeader title="Bank and AutoPay" />

        <Text style={styles.subheader}>All banks ({banks.length})</Text>

        <View style={styles.grid}>
          {banks.map((b: any) => (
            <BankTile
              key={b.id || b._id}
              bankName={b.bankName}
              accountNumber={b.accountNumber}
              isPrimary={b.isPrimary}
              onPress={() => router.push(`/(bank-accounts)/${b.id || b._id}`)}
            />
          ))}
          <AddBankTile onPress={() => router.push('/(bank-accounts)/add')} />
        </View>

        {banks.length === 0 && (
          <NoData message="No bank accounts linked yet. Tap the tile above to add your first bank." />
        )}
      </VStack>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  subheader: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
