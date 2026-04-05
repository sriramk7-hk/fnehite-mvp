import React, { useState, useEffect, useMemo, useRef } from 'react'
import { StyleSheet, View, TouchableOpacity, ActivityIndicator } from 'react-native'
import { PAYMENT_METHODS } from '@/constants/transaction'
import { ACCENT_COLORS } from '@/constants/theme'
import { Text } from '@/components/ui/text'
import { useMutation } from '@tanstack/react-query'
import { getMFOrderReviewStatus, OrderConsentUpdation, CreatePayment, completeMFOrder } from '@/api/purchase'
import { useMessage } from '@/context/MessageContext'
import { useRouter, useLocalSearchParams } from 'expo-router'
import SuccessModal from '@/components/ui/success-modal'
import { Surface } from '@/components/ui/surface'
import * as WebBrowser from 'expo-web-browser';
import constants from '@/constants/constants'
import storage from '@/utils/storage'
import { getOrderStatus } from '@/api/fund'

type PaymentFlowStep = 'init' | 'processing' | 'gateway' | 'complete'
const PAYMENT_FLOW_STORAGE_KEY = 'payment-flow:current'

type PersistedPaymentState = {
  orderId: string
  transactionId: string
  investmentType: string
  step: PaymentFlowStep
  method: string
  amount: string
  loading: boolean
  isConsentUpdated: boolean
}

const POLLING_M_SEC = 3000

let pollInterval: any;

export const ConfirmPayments: React.FC<{ investmentType: string, orderId: string, transactionId: string, bundleId?: string | null, isRetry?: string | boolean, amountProp?: string }> = ({ investmentType, orderId, transactionId, bundleId = null, isRetry, amountProp }) => {
  const { showMessage } = useMessage();
  const router = useRouter();
  const [flowOrderId, setFlowOrderId] = useState<string>(orderId)
  const [flowTransactionId, setFlowTransactionId] = useState<string>(transactionId)
  const [flowInvestmentType, setFlowInvestmentType] = useState<string>(investmentType)
  const [method, setMethod] = useState<string>(PAYMENT_METHODS.ACH)
  const [amount, setAmount] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState<PaymentFlowStep>('init')
  const [isConsentUpdated, setIsConsentUpdated] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [isPolling, setIsPolling] = useState(false);
  const [modalLoading, setModalLoading] = useState(false)
  const [modalMessage, setModalMessage] = useState('Processing payment...')
  const hasAutoFinalizeTriggered = useRef(false)
  const { paymentCompleted } = useLocalSearchParams();
  const paymentCompletedValue = String(paymentCompleted || '').toLowerCase() === 'true'
  const effectiveOrderId = useMemo(() => flowOrderId || orderId, [flowOrderId, orderId])
  const effectiveTransactionId = useMemo(() => flowTransactionId || transactionId, [flowTransactionId, transactionId])
  const effectiveInvestmentType = useMemo(() => flowInvestmentType || investmentType, [flowInvestmentType, investmentType])

  const amountNumber = parseFloat(amount || '0')

  const showLoadingModal = (message: string) => {
    setModalMessage(message)
    setModalLoading(true)
    setModalVisible(true)
  }

  const showSuccessModal = (message: string) => {
    setModalMessage(message)
    setModalLoading(false)
    setModalVisible(true)
  }

  const hideModal = () => {
    setModalVisible(false)
  }

  const persistFlowState = async (payload: PersistedPaymentState) => {
    try {
      await storage.setItem(PAYMENT_FLOW_STORAGE_KEY, payload)
    } catch {
      // Non-blocking: payment flow should continue even if local persistence fails
    }
  }

  const clearPersistedFlowState = async () => {
    try {
      await storage.removeItem(PAYMENT_FLOW_STORAGE_KEY)
    } catch {
      // Non-blocking cleanup
    }
  }

  const finalizeMutation = useMutation({
    mutationFn: async () => {
      if (!effectiveOrderId) {
        throw new Error('Missing order context for finalization')
      }
      showLoadingModal('Finalizing your order...')
      return await completeMFOrder({ orderId: effectiveOrderId, transactionId: effectiveTransactionId, investmentType: effectiveInvestmentType })
    },
    onSuccess: async (completeResp: any) => {
      if (completeResp?.isOrderComplete) {
        setStep('complete')
        await clearPersistedFlowState()
        showSuccessModal('Payment successful!')
        setTimeout(() => {
          router.replace('/(payments)/payment-success')
        }, 1200)
      } else {
        hideModal()
        clearInterval(pollInterval)
        showMessage({ type: 'error', message: 'Order completion failed' })
        await clearPersistedFlowState()
        router.dismissAll()
      }
    },
    onError: async (err: any) => {
      hideModal()
      clearInterval(pollInterval)
      showMessage({ type: 'error', message: err.message || 'Order completion failed' })
      await clearPersistedFlowState()
      router.dismissAll()
    },
  })

  const initiatePaymentMutation = useMutation({
    mutationFn: async () => {
      if (!effectiveOrderId) {
        throw new Error('Missing order context for payment')
      }

      // Check if consent needs updation
      if (!isConsentUpdated) {
        showLoadingModal('Updating order consent...')
        const consentResp = await OrderConsentUpdation({ orderId: effectiveOrderId })
        if (!consentResp?.status) throw new Error('Consent update failed')
        setIsConsentUpdated(true)
      }

      showLoadingModal('Creating payment request...')
      const paymentResp = await CreatePayment({ orderId: effectiveOrderId, transactionId: effectiveTransactionId, paymentMethod: method, investmentType: effectiveInvestmentType })
      if (!paymentResp?.tokenUrl) throw new Error('Payment gateway URL not received')
      return paymentResp
    },
    onSuccess: async (paymentResp: any) => {
      setStep('gateway')
      await persistFlowState({
        orderId: effectiveOrderId,
        transactionId: effectiveTransactionId,
        investmentType: effectiveInvestmentType,
        step: 'gateway',
        method,
        amount,
        loading: false,
        isConsentUpdated: true,
      })
      hideModal()
      await WebBrowser.openBrowserAsync(paymentResp.tokenUrl)
      showMessage({ type: 'info', message: 'Complete payment in browser. You will be redirected back automatically.' })
    },
    onError: async (err: any) => {
      hideModal()
      showMessage({ type: 'error', message: err.message || 'Payment initiation failed' })
      await clearPersistedFlowState()
      router.dismissAll()
    },
  })

  const disabled =
    !amount ||
    isNaN(amountNumber) ||
    amountNumber <= 0 ||
    loading ||
    initiatePaymentMutation.isPending ||
    finalizeMutation.isPending

  // On mount, hydrate existing state, else check review status
  useEffect(() => {
    const hydrateOrInitialize = async () => {
      setLoading(true);
      try {
        const persisted = await storage.getItem<PersistedPaymentState>(PAYMENT_FLOW_STORAGE_KEY)

        if (persisted?.step && persisted?.method) {
          setFlowOrderId(persisted.orderId || orderId)
          setFlowTransactionId(persisted.transactionId || transactionId)
          setFlowInvestmentType(persisted.investmentType || investmentType)
          setStep(persisted.step)
          setMethod(persisted.method)
          setAmount(persisted.amount || '')
          setLoading(Boolean(persisted.loading))
          setIsConsentUpdated(Boolean(persisted.isConsentUpdated))
          setIsHydrated(true)
          return
        }

        // If returning from payment gateway, skip review-status fetch and move to finalize path.
        if (paymentCompletedValue) {
          setStep('gateway')
          setIsHydrated(true)
          return
        }

        const isRetryVal = String(isRetry || '').toLowerCase() === 'true';
        if (isRetryVal && amountProp) {
          setAmount(amountProp);
          setStep('processing');
          setIsConsentUpdated(false);

          await persistFlowState({
            orderId: effectiveOrderId,
            transactionId: effectiveTransactionId,
            investmentType: effectiveInvestmentType,
            step: 'processing',
            method,
            amount: amountProp,
            loading: false,
            isConsentUpdated: false,
          })
          setIsHydrated(true)
          return;
        }

        const review = await getMFOrderReviewStatus(effectiveOrderId);
        if (!review?.isReviewCompleted) {
          showMessage({ type: 'error', message: 'Order review not completed.' });
          await clearPersistedFlowState()
          router.dismissAll();
          return;
        }

        const reviewedAmount = review.orderDetails?.amount?.toString() || ''
        setAmount(reviewedAmount);
        setStep('processing');
        setIsConsentUpdated(Boolean(review?.isConsentUpdated));

        await persistFlowState({
          orderId: effectiveOrderId,
          transactionId: effectiveTransactionId,
          investmentType: effectiveInvestmentType,
          step: 'processing',
          method,
          amount: reviewedAmount,
          loading: false,
          isConsentUpdated: Boolean(review?.isConsentUpdated),
        })
        setIsHydrated(true)
      } catch (err: any) {
        showMessage({ type: 'error', message: err.message || 'Failed to check order review.' });
        router.dismissAll();
      } finally {
        setLoading(false);
      }
    };
    hydrateOrInitialize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId, transactionId, investmentType, paymentCompletedValue, effectiveOrderId, effectiveTransactionId, effectiveInvestmentType]);

  // Persist flow state whenever state changes after hydration
  useEffect(() => {
    if (!isHydrated || step === 'complete') return
    persistFlowState({
      orderId: effectiveOrderId,
      transactionId: effectiveTransactionId,
      investmentType: effectiveInvestmentType,
      step,
      method,
      amount,
      loading: loading || initiatePaymentMutation.isPending || finalizeMutation.isPending,
      isConsentUpdated,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, method, amount, isHydrated, loading, initiatePaymentMutation.isPending, finalizeMutation.isPending, effectiveOrderId, effectiveTransactionId, effectiveInvestmentType, isConsentUpdated])

  useEffect(() => {

    const checkStatusAndFinalize = async () => {
      // Only poll if we are in the gateway step (waiting for user to return/finish)
      if (step !== 'gateway' || !isHydrated || hasAutoFinalizeTriggered.current) return;

      // If redirected back with paymentCompleted=true, or just naturally polling
      if (paymentCompletedValue || step === 'gateway') {
        setIsPolling(true);
        showLoadingModal("Fetching Payment Status..")

        pollInterval = setInterval(async () => {
          try {
            // Poll the review status or a specific payment status API
            const status = await getOrderStatus(effectiveOrderId);

            console.log("ORDER STATUS", status)

            // Logic: If backend says payment is verified/captured
            if (status && !status?.isPaymentPending && !hasAutoFinalizeTriggered.current) {
              hasAutoFinalizeTriggered.current = true;
              clearInterval(pollInterval);
              setIsPolling(false);
              finalizeMutation.mutate();
            }
          } catch (err) {
            clearInterval(pollInterval);
            console.error("Polling error:", err);
          }
        }, POLLING_M_SEC); // Poll every 3 seconds
      }
    };

    checkStatusAndFinalize();

    return () => {
      if (pollInterval) clearInterval(pollInterval);
    };
  }, [step, isHydrated, paymentCompletedValue, effectiveOrderId]);

  // Auto-complete payment if paymentCompleted param is present
  useEffect(() => {
    if (!isHydrated) return
    if (paymentCompletedValue && step === 'gateway' && !hasAutoFinalizeTriggered.current) {
      hasAutoFinalizeTriggered.current = true
      finalizeMutation.mutate()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentCompletedValue, step, isHydrated]);

  // Main payment flow
  const handleCompletePayment = () => {
    initiatePaymentMutation.mutate()
  };

  return (
    <View>
      <Surface className='p-4'>
        <Text style={styles.title}>Add Payment</Text>
        <Text style={styles.label}>Amount: {constants.CURRENCY_SYMBOL}{amount}</Text>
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
                disabled={loading}
              >
                <Text style={[styles.methodText, selected && styles.methodTextSelected]}>{value}</Text>
              </TouchableOpacity>
            )
          })}
        </View>

        {step === 'processing' && (
          <TouchableOpacity
            style={[styles.addButton, disabled && styles.addButtonDisabled]}
            disabled={disabled}
            onPress={handleCompletePayment}
          >
            <Text style={styles.addButtonText}>{initiatePaymentMutation.isPending ? 'Processing...' : 'Add Payment'}</Text>
          </TouchableOpacity>
        )}

        {/* No button for 'gateway' step, auto-completion handled by effect above */}
      </Surface>
      <SuccessModal
        visible={modalVisible}
        loading={modalLoading}
        durationSeconds={modalLoading ? 0 : 2}
        message={modalMessage}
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
  currency: {
    fontSize: 18,
    marginRight: 8,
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