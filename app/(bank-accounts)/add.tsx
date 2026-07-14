import React, { useState } from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useMutation } from '@tanstack/react-query';

import { ScreenLayout } from '@/components/ui/screen-layout';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { Input, InputField } from '@/components/ui/input';
import { Surface } from '@/components/ui/surface';
import { Button, ButtonText, ButtonSpinner } from '@/components/ui/button';
import { BackHeader } from '@/components/ui/back-header';
import { fetchBankDetails, addBankAccount } from '@/api/investors';
import { useMessage } from '@/context/MessageContext';
import { useMembersStore } from '@/stores/membersStore';
import { useVerifyBank } from '@/hooks/useVerifyBank';
import { GRADIENT_BACKGROUND_1 } from '@/constants/images';
import { THEME_COLORS } from '@/constants/theme';

export default function LinkBankAccountScreen() {
  const router = useRouter();
  const { showMessage } = useMessage();
  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);

  const [ifsc, setIfsc] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountHolderName, setAccountHolderName] = useState(currentMember?.name || '');
  const [bankDetails, setBankDetails] = useState<any | null>(null);

  const fetchMutation = useMutation({
    mutationFn: () => fetchBankDetails(ifsc.trim()),
    onSuccess: (data) => {
      setBankDetails(data?.ifscInformation || {});
      showMessage({ type: 'success', message: 'Bank details fetched' });
    },
    onError: (error: any) => {
      showMessage({ type: 'error', message: error.message || 'Failed to fetch bank details' });
    },
  });

  const verifyMutation = useVerifyBank();

  const addMutation = useMutation({
    mutationFn: (payload: any) => {
      if (!currentMember) throw new Error('No current member selected');
      return addBankAccount({ bankaccountObj: payload, investorprofileId: currentMember.id });
    },
    onSuccess: async (data) => {
      const bankToAdd = data?.bankaccount || {
        id: data?.bankaccount?._id,
        bankName: bankDetails?.bankName || 'Unknown',
        ifscCode: bankDetails?.ifscCode || ifsc.trim(),
        accountNumber: accountNumber.trim(),
        branchName: bankDetails?.branchName || '',
        primaryAccountHolderName: accountHolderName.trim(),
        isVerified: false,
      };
      updateCurrentMember({ banks: [...(currentMember?.banks || []), bankToAdd] });

      const ifscForVerify = bankToAdd.ifscCode || bankDetails?.ifscCode || ifsc.trim();
      const accountForVerify = bankToAdd.accountNumber || accountNumber.trim();

      try {
        const { isVerified } = await verifyMutation.mutateAsync({
          ifscCode: ifscForVerify,
          accountNumber: accountForVerify,
        });
        showMessage({
          type: isVerified ? 'success' : 'error',
          message: isVerified
            ? 'Bank added & verified'
            : 'Bank added. Verification failed — you can retry from Bank Details.',
        });
      } catch {
        showMessage({
          type: 'error',
          message: 'Bank added but verification failed to run.',
        });
      }

      router.canGoBack() && router.back();
    },
    onError: (error: any) => {
      showMessage({ type: 'error', message: error.message || 'Failed to add bank account' });
    },
  });

  const onFetch = () => {
    if (!ifsc.trim()) {
      showMessage({ type: 'error', message: 'Please enter IFSC code' });
      return;
    }
    if (!accountNumber.trim()) {
      showMessage({ type: 'error', message: 'Please enter account number' });
      return;
    }
    if (!accountHolderName.trim()) {
      showMessage({ type: 'error', message: 'Please enter account holder name' });
      return;
    }
    fetchMutation.mutate();
  };

  const onAdd = () => {
    if (!bankDetails) return;
    addMutation.mutate({
      primaryAccountHolderName: accountHolderName.trim(),
      bankName: bankDetails.bankName || '',
      branchName: bankDetails.branchName || '',
      ifscCode: bankDetails.ifscCode || ifsc.trim(),
      accountNumber: accountNumber.trim(),
      isVerified: false,
    });
  };

  const busy = fetchMutation.isPending || addMutation.isPending || verifyMutation.isPending;

  return (
    <ImageBackground source={GRADIENT_BACKGROUND_1} className="flex-1" resizeMode="cover">
      <ScreenLayout className="pb-24">
        <VStack space="lg">
          <BackHeader title="" />

          <VStack space="xs" className="items-center">
            <Heading size="xl" style={styles.title}>Link a Bank Account</Heading>
            <Text style={styles.subtitle}>
              We'll fetch and verify your bank in seconds.
            </Text>
          </VStack>

          <VStack space="md">
            <VStack space="xs">
              <Text style={styles.fieldLabel}>IFSC Code</Text>
              <Input variant="outline" size="lg" className="bg-white">
                <InputField
                  placeholder="Enter IFSC Code"
                  value={ifsc}
                  onChangeText={(v) => setIfsc(v.toUpperCase())}
                  autoCapitalize="characters"
                  maxLength={11}
                />
              </Input>
            </VStack>

            <VStack space="xs">
              <Text style={styles.fieldLabel}>Account Number</Text>
              <Input variant="outline" size="lg" className="bg-white">
                <InputField
                  placeholder="Enter Account Number"
                  value={accountNumber}
                  onChangeText={setAccountNumber}
                  keyboardType="numeric"
                />
              </Input>
            </VStack>

            <VStack space="xs">
              <Text style={styles.fieldLabel}>Account Holder Name</Text>
              <Input variant="outline" size="lg" className="bg-white">
                <InputField
                  placeholder="Enter Account Holder Name"
                  value={accountHolderName}
                  onChangeText={setAccountHolderName}
                />
              </Input>
            </VStack>
          </VStack>

          {bankDetails ? (
            <Surface className="rounded-xl p-4" style={styles.previewCard}>
              <VStack space="xs">
                <Text style={styles.previewLabel}>Bank</Text>
                <Text style={styles.previewName}>
                  {(bankDetails.bankName || 'Unknown bank').toUpperCase()}
                </Text>
                <Text style={styles.previewBranch}>
                  {bankDetails.branchName || 'Unknown branch'}
                </Text>
              </VStack>
            </Surface>
          ) : null}

          <Button
            onPress={bankDetails ? onAdd : onFetch}
            isDisabled={busy}
            className="mt-4 rounded-2xl h-14"
            style={styles.submit}
          >
            {busy && <ButtonSpinner color="#fff" />}
            <ButtonText className="text-white font-bold text-lg">
              {bankDetails
                ? verifyMutation.isPending
                  ? 'Verifying…'
                  : addMutation.isPending
                  ? 'Adding…'
                  : 'Add Bank Account'
                : fetchMutation.isPending
                ? 'Fetching…'
                : 'Fetch Bank Details'}
            </ButtonText>
          </Button>
        </VStack>
      </ScreenLayout>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  title: {
    color: THEME_COLORS[500],
    fontWeight: '800',
    textAlign: 'center',
  },
  subtitle: {
    color: '#475569',
    fontSize: 13,
    textAlign: 'center',
  },
  fieldLabel: {
    fontSize: 13,
    color: '#0f172a',
    fontWeight: '700',
    marginBottom: 4,
  },
  previewCard: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  previewLabel: {
    fontSize: 11,
    color: '#94a3b8',
    letterSpacing: 1,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  previewName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
  },
  previewBranch: {
    fontSize: 13,
    color: '#64748b',
  },
  submit: {
    backgroundColor: '#0f172a',
  },
});
