import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useMutation } from '@tanstack/react-query';
import { Check } from 'lucide-react-native';

import { VStack } from '@/components/ui/vstack';
import { Text } from '@/components/ui/text';
import { FloatingLabelInput } from '@/components/auth/registration/floating-label-input';
import { fetchBankDetails } from '@/api/investors';
import { useMessage } from '@/context/MessageContext';
import { THEME_COLORS, THEME_COLORS_2 } from '@/constants/theme';

export type BankAccountFieldsValue = {
  ifscCode: string;
  accountNumber: string;
  primaryAccountHolderName: string;
  bankName?: string;
  branchName?: string;
};

type Props = {
  value: BankAccountFieldsValue;
  onChange: (patch: Partial<BankAccountFieldsValue>) => void;
  defaultHolderName?: string;
};

export function BankAccountFields({ value, onChange, defaultHolderName }: Props) {
  const { showMessage } = useMessage();

  useEffect(() => {
    if (!value.primaryAccountHolderName && defaultHolderName) {
      onChange({ primaryAccountHolderName: defaultHolderName });
    }
  }, [defaultHolderName]);

  const fetchMutation = useMutation({
    mutationFn: () => fetchBankDetails(value.ifscCode.trim()),
    onSuccess: (data) => {
      const info = data?.ifscInformation || {};
      onChange({
        bankName: info.bankName || '',
        branchName: info.branchName || '',
        ifscCode: info.ifscCode || value.ifscCode.trim(),
      });
      showMessage({ type: 'success', message: 'Bank details fetched' });
    },
    onError: (err: any) => {
      showMessage({ type: 'error', message: err?.message || 'Failed to fetch bank details' });
    },
  });

  const onFetch = () => {
    if (!value.ifscCode?.trim()) {
      showMessage({ type: 'error', message: 'Please enter IFSC code' });
      return;
    }
    fetchMutation.mutate();
  };

  const canFetch = !!value.ifscCode?.trim() && !fetchMutation.isPending;

  return (
    <VStack space="md">
      <FloatingLabelInput
        label="IFSC Code"
        value={value.ifscCode}
        onChangeText={(v) => onChange({ ifscCode: v.toUpperCase(), bankName: '', branchName: '' })}
        placeholder="HDFC0001234"
        autoCapitalize="characters"
        autoCorrect={false}
        maxLength={11}
      />

      <FloatingLabelInput
        label="Account Number"
        value={value.accountNumber}
        onChangeText={(v) => onChange({ accountNumber: v.replace(/[^0-9]/g, '') })}
        placeholder="5010 0234 5678 90"
        keyboardType="number-pad"
      />

      <FloatingLabelInput
        label="Account Holder Name"
        value={value.primaryAccountHolderName}
        onChangeText={(v) => onChange({ primaryAccountHolderName: v })}
        placeholder="Full name as per bank"
        autoCapitalize="characters"
      />

      {value.bankName ? (
        <View style={styles.previewCard}>
          <View style={styles.previewBadge}>
            <Check size={14} color="#ffffff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text className="text-base font-bold text-gray-900">
              {value.bankName}
            </Text>
            {value.branchName ? (
              <Text className="text-xs text-gray-500" style={{ marginTop: 2 }}>
                {value.branchName}
              </Text>
            ) : null}
          </View>
        </View>
      ) : (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onFetch}
          disabled={!canFetch}
          style={[styles.fetchButton, !canFetch && { opacity: 0.5 }]}
        >
          {fetchMutation.isPending ? (
            <ActivityIndicator color="#111827" />
          ) : null}
          <Text className="text-base font-semibold text-gray-900">
            {fetchMutation.isPending ? 'Fetching…' : 'Fetch Bank Details'}
          </Text>
        </TouchableOpacity>
      )}
    </VStack>
  );
}

export function isBankAccountFieldsValid(v: BankAccountFieldsValue): boolean {
  return (
    !!v.ifscCode?.trim() &&
    !!v.accountNumber?.trim() &&
    !!v.primaryAccountHolderName?.trim() &&
    !!v.bankName?.trim()
  );
}

const styles = StyleSheet.create({
  fetchButton: {
    alignSelf: 'stretch',
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#111827',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
  },
  previewCard: {
    backgroundColor: THEME_COLORS_2.b,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  previewBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: THEME_COLORS[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default BankAccountFields;
