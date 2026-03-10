import React from 'react';
import { ImageBackground, ScrollView, View } from 'react-native';
import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { ThemedText } from '@/components/themed-text';
import { ThemedInput } from '@/components/themed-input';
import { Button, ButtonText } from '@/components/ui/button';
import { useForm, Controller } from 'react-hook-form';
import { useMembersStore } from '@/stores/membersStore';
import { updateBankAccount } from '@/api/investors';
import { useMutation } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { GRADIENT_BACKGROUND_1 } from '@/constants/images';


export default function EditBankAccount() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const account = params.account as string | undefined;

  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);

  const bank = React.useMemo(() => {
    return currentMember?.banks?.find((b) => b.accountNumber === account) ?? null;
  }, [currentMember, account]);

  const { control, handleSubmit } = useForm({
    defaultValues: {
      name: bank?.name || '',
      ifsc: bank?.ifsc || '',
      accountNumber: bank?.accountNumber || '',
      isVerified: !!bank?.isVerified,
    }
  });

  const mutation = useMutation({
    mutationFn: (payload: any) => {
      if (!currentMember) throw new Error('No member');
      return updateBankAccount(currentMember.id, account || payload.accountNumber, payload);
    },
    onSuccess(data, variables) {
      // update store: replace bank with matching accountNumber
      const updated = (currentMember?.banks || []).map((b) =>
        b.accountNumber === (account || variables.accountNumber) ? { ...b, ...variables } : b
      );
      updateCurrentMember({ banks: updated });
      router.back();
    },
    onError(err: any) {
      // show message via MessageContext? keep simple
      console.warn('Failed to update bank', err);
    }
  });

  const onSubmit = (values: any) => {
    mutation.mutate(values);
  };

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_1} className="flex-1" resizeMode="cover">
      <ScreenLayout navbarPage={true}>
        <ScrollView>
          <VStack space="lg">
            <ThemedText type="title" themed>Edit Bank Account</ThemedText>
            <VStack space="md">
              <Controller control={control} name="name" render={({ field: { onChange, value } }) => (
                <ThemedInput placeholder="Bank Name" value={value} onChangeText={onChange} />
              )} />

              <Controller control={control} name="ifsc" render={({ field: { onChange, value } }) => (
                <ThemedInput placeholder="IFSC" value={value} onChangeText={onChange} />
              )} />

              <Controller control={control} name="accountNumber" render={({ field: { onChange, value } }) => (
                <ThemedInput placeholder="Account Number" value={value} onChangeText={onChange} />
              )} />

              <Controller control={control} name="isVerified" render={({ field: { onChange, value } }) => (
                <Button onPress={() => onChange(!value)}>
                  <ButtonText>{value ? 'Verified' : 'Not Verified'}</ButtonText>
                </Button>
              )} />

              <Button onPress={handleSubmit(onSubmit)}>
                <ButtonText>{mutation.isPending ? 'Saving...' : 'Save'}</ButtonText>
              </Button>
            </VStack>
          </VStack>
        </ScrollView>
      </ScreenLayout>
    </ImageBackground>
  );
}
