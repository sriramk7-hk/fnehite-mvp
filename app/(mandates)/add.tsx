import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';

import { ScreenLayout } from '@/components/ui/screen-layout';
import { Text } from '@/components/ui/text';
import { useMembersStore } from '@/stores/membersStore';

export default function AddMandateRedirect() {
  const router = useRouter();
  const currentMember = useMembersStore((s) => s.currentMember);

  useEffect(() => {
    const banks = currentMember?.banks || [];
    const primary = banks.find((b: any) => b.isPrimary) || banks[0];
    const bankId = (primary as any)?.id || (primary as any)?._id;
    if (bankId) {
      router.replace(`/(bank-accounts)/${bankId}/create-autopay`);
    } else {
      router.replace('/(bank-accounts)');
    }
  }, [currentMember, router]);

  return (
    <ScreenLayout>
      <View>
        <Text>Redirecting…</Text>
      </View>
    </ScreenLayout>
  );
}
