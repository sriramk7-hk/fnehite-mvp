

import React, { useState } from 'react'
import { StyleSheet, View, TouchableOpacity } from 'react-native'
import { PAYMENT_METHODS } from '@/constants/transaction'
import { ACCENT_COLORS } from '@/constants/theme'
import { Input, InputField } from '@/components/ui/input'
import { Text } from '@/components/ui/text'
import { useMutation } from '@tanstack/react-query'
import { completeMFOrder } from '@/api/purchase'
import { useMessage } from '@/context/MessageContext'
import { useRouter } from 'expo-router'
import SuccessModal from '@/components/ui/success-modal'
import { PAYMENT_STATUS } from '@/constants/transaction'
import { Surface } from '@/components/ui/surface'

export const ConfirmPayments: React.FC<{ investmentType: string, orderId: string, transactionId: string }> = ({ investmentType, orderId, transactionId }) => {
  const { showMessage } = useMessage();
  const router = useRouter();
  const [method, setMethod] = useState<string>(PAYMENT_METHODS.ACH)
  const [amount, setAmount] = useState<string>('')

  const amountNumber = parseFloat(amount || '0')
  const disabled = !amount || isNaN(amountNumber) || amountNumber <= 0

  const handleMemberInvestment = () => {
    router.push("/(investment)/select-fund")
  }

  const registerMutation = useMutation({
    mutationFn: completeMFOrder,
    onSuccess: (data) => {
      showMessage({ type: 'success', message: 'Payment successful!' });
      handleMemberInvestment();
    },
    onError: (error: any) => {
      showMessage({ type: 'error', message: error.message || 'Payment failed' });
    },
  });

  const handleCompletePayment = () => {
    registerMutation.mutate({
      orderId: orderId,
      transactionId: transactionId,
      paymentMethod: method,
      paymentStatus: PAYMENT_STATUS.SUCCESS
    });
  }

  return (
    <View>
        <Surface className='p-4'>
        <Text style={styles.title}>Add Payment</Text>

        <Text style={styles.label}>Mode of payment</Text>
        <View style={styles.methodsRow}>
            {Object.keys(PAYMENT_METHODS).map((key) => {
            const value = (PAYMENT_METHODS as any)[key]
            const selected = method === value
            return (
                <TouchableOpacity
                key={value}
                style={[styles.methodButton, selected && styles.methodButtonSelected]}
                onPress={() => setMethod(value)}
                >
                <Text style={[styles.methodText, selected && styles.methodTextSelected]}>{value}</Text>
                </TouchableOpacity>
            )
            })}
        </View>

        <Text style={styles.label}>Amount</Text>
        <View style={styles.amountRow}>
            <Text style={styles.currency}>₹</Text>
            <Input style={styles.input}>
            <InputField
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                placeholder="0.00"
                placeholderTextColor="#999"
            />
            </Input>
        </View>

        <TouchableOpacity
            style={[styles.addButton, disabled && styles.addButtonDisabled]}
            disabled={disabled}
            onPress={handleCompletePayment}
        >
            <Text style={styles.addButtonText}>Add Payment</Text>
        </TouchableOpacity>
        </Surface>
        <SuccessModal
            loading={registerMutation.isPending}
            visible={registerMutation.isSuccess}
            message="Your payment has been processed successfully."
        />
    </View>
  )
}

const styles = StyleSheet.create({
  title: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    color: '#333',
    marginTop: 12,
    marginBottom: 8,
  },
  methodsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  } as any,
  methodButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
    marginRight: 8,
  },
  methodButtonSelected: {
    backgroundColor: ACCENT_COLORS.finhite_green,
  },
  methodText: {
    color: '#111827',
  },
  methodTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e6e6e6',
    borderRadius: 8,
    paddingLeft: 12,
  },
  currency: {
    fontSize: 18,
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 44,
    fontSize: 16,
  },
  addButton: {
    marginTop: 20,
    backgroundColor: ACCENT_COLORS.finhite_green,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonDisabled: {
    opacity: 0.6,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
})

export default ConfirmPayments