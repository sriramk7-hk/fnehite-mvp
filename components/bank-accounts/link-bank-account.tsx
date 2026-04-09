import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { VStack } from '@/components/ui/vstack';
import { ThemedText } from '@/components/themed-text';
import { ThemedInput } from '@/components/themed-input';
import { Button, ButtonText } from '@/components/ui/button';
import { useMutation } from '@tanstack/react-query';
import { fetchBankDetails, addBankAccount } from '@/api/investors';
import { useMessage } from '@/context/MessageContext';
import { useMembersStore } from '@/stores/membersStore';
import { useRouter } from 'expo-router';

export function LinkBankAccount() {
  const { showMessage } = useMessage();
  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);

  const [ifsc, setIfsc] = useState('');
  const [accountHolderName, setAccountHolderName] = useState(currentMember?.name || '');
  const [accountNumber, setAccountNumber] = useState('');
  const [bankDetails, setBankDetails] = useState<any | null>(null);
  const [showForm, setShowForm] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (currentMember?.name && !accountHolderName) {
      setAccountHolderName(currentMember.name);
    }
  }, [currentMember?.name, accountHolderName]);

  const fetchMutation = useMutation({
    mutationFn: () => fetchBankDetails(ifsc.trim()),
    onSuccess(data) {
      setBankDetails(data?.ifscInformation || {});
      showMessage({ type: 'success', message: 'Bank details fetched' });
    },
    onError(error: any) {
      showMessage({ type: 'error', message: error.message || 'Failed to fetch bank details' });
    },
  });

  const addMutation = useMutation({
    mutationFn: (payload: any) => {
      if (!currentMember) throw new Error('No current member selected');
      return addBankAccount({ bankaccountObj: payload, investorprofileId: currentMember.id });
    },
    onSuccess(data) {
      // Use the returned bank object from the server if available, otherwise fallback to local construction
      const bankToAdd = data?.bankaccount || {
        id: data?.bankaccount?._id,
        bankName: bankDetails?.bankName || 'Unknown',
        ifscCode: bankDetails?.ifscCode || ifsc.trim(),
        accountNumber: accountNumber.trim(),
        branchName: bankDetails?.branchName || '',
        primaryAccountHolderName: accountHolderName.trim() || '',
        isVerified: false,
      };

      updateCurrentMember({
        banks: [...(currentMember?.banks || []), bankToAdd],
      });
      showMessage({ type: 'success', message: 'Bank linked to member' });
      // reset local state
      setIfsc('');
      setAccountNumber('');
      setAccountHolderName('');
      setBankDetails(null);
      router.canGoBack() && router.back()
    },
    onError(error: any) {
      showMessage({ type: 'error', message: error.message || 'Failed to add bank account' });
    },
  });

  const onFetchPress = () => {
    if (!ifsc.trim()) {
      showMessage({ type: 'error', message: 'Please enter IFSC code' });
      return;
    }
    fetchMutation.mutate();
  };

  const onAddPress = () => {
    if (!bankDetails) return;
    const payload = {
      primaryAccountHolderName: accountHolderName.trim() || '',
      bankName: bankDetails.bankName || '',
      branchName: bankDetails.branchName || '',
      ifscCode: bankDetails.ifscCode || ifsc.trim(),
      accountNumber: accountNumber.trim(),
      isVerified: false, // default to false, can be updated later based on actual verification process
    };
    addMutation.mutate(payload);
  };

  return (
    <View>
      <VStack space="lg" className="items-center">
        <ThemedText type="title" themed className="text-center">Link a Bank Account</ThemedText>


        <VStack space="md" className="w-full">
          <ThemedText type="subtitleThin" themed>IFSC Code</ThemedText>
          <ThemedInput placeholder="Enter IFSC Code" value={ifsc} onChangeText={setIfsc} />

          <ThemedText type="subtitleThin" themed>Account Number</ThemedText>
          <ThemedInput placeholder="Enter Account Number" value={accountNumber} onChangeText={setAccountNumber} />

          <ThemedText type="subtitleThin" themed>Account Holder Name</ThemedText>
          <ThemedInput placeholder="Enter Account Holder Name" value={accountHolderName} onChangeText={setAccountHolderName} />
        </VStack>

        {bankDetails && (
          <VStack space="sm" className="w-full">
            <ThemedText type="subtitle" themed>Bank</ThemedText>
            <ThemedText type="subtitleThin" themed>{bankDetails.bankName || 'Unknown bank'}</ThemedText>
            <ThemedText type="subtitleThin" themed>{bankDetails.branchName || 'Unknown branch'}</ThemedText>
            <ThemedText type="subtitleThin" themed>Verified: {bankDetails.isVerified ? 'Yes' : 'No'}</ThemedText>
          </VStack>
        )}

        <VStack space="sm" className="w-full">
          {!bankDetails ? (
            <Button onPress={onFetchPress} disabled={fetchMutation.isPending}>
              <ButtonText>{fetchMutation.isPending ? 'Fetching...' : 'Fetch Bank Details'}</ButtonText>
            </Button>
          ) : (
            <Button onPress={onAddPress} disabled={addMutation.isPending}>
              <ButtonText>{addMutation.isPending ? 'Adding...' : 'Add Bank Account'}</ButtonText>
            </Button>
          )}
        </VStack>
      </VStack>
    </View>
  );
}

export default LinkBankAccount;