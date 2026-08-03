import React, { useState, useEffect, useMemo, useRef } from 'react'
import { StyleSheet, View, TouchableOpacity, ActivityIndicator } from 'react-native'
import { PAYMENT_METHODS } from '@/constants/transaction'
import { ACCENT_COLORS } from '@/constants/theme'
import { Text } from '@/components/ui/text'
import { useMutation } from '@tanstack/react-query'
import { getMFOrderReviewStatus, OrderConsentUpdation, CreatePayment, completeMFOrder, retryMFPurchase } from '@/api/purchase'
import { useMessage } from '@/context/MessageContext'
import { useRouter, useLocalSearchParams } from 'expo-router'
import SuccessModal from '@/components/ui/success-modal'
import { Surface } from '@/components/ui/surface'
import * as WebBrowser from 'expo-web-browser';
import constants from '@/constants/constants'
import storage from '@/utils/storage'
import { getOrderStatus } from '@/api/fund'
import { ORDER_TYPE } from '@/constants/fund'
import { LumpsumProcessingSteps, type LumpsumStep } from '@/components/payments/lumpsum-processing-steps'
import { useGoalsStore } from '@/stores/goalsStore'
import { updateGoalOrders, goalKeys } from '@/api/goals'
import { holdingsKey } from '@/api/holdings'
import { investorKeys } from '@/api/investors'
import { transactionsKey } from '@/api/transactions'
import { useQueryClient } from '@tanstack/react-query'
import { useMembersStore } from '@/stores/membersStore'
import { ConsentOtpDrawer } from '@/components/otp/consent-otp-drawer'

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
const POLLING_MAX_MS = 60000
const REVIEW_POLL_INTERVAL_MS = 1000
const REVIEW_POLL_MAX_MS = 8000

type WaitingReason = 'polling' | 'awaiting-user'

export const ConfirmPayments: React.FC<{ investmentType: string, orderId: string, transactionId: string, bundleId?: string | null, isRetry?: string | boolean, amountProp?: string }> = ({ investmentType, orderId, transactionId, bundleId = null, isRetry, amountProp }) => {
  const { showMessage } = useMessage();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [flowOrderId, setFlowOrderId] = useState<string>(orderId)
  const [flowTransactionId, setFlowTransactionId] = useState<string>(transactionId)
  const [flowInvestmentType, setFlowInvestmentType] = useState<string>(investmentType)
  const isLumpsum = (flowInvestmentType || investmentType) === ORDER_TYPE.LUMPSUM
  const isPremade = (flowInvestmentType || investmentType) === ORDER_TYPE.PREMADE
  const isAutoUpiFlow = isLumpsum || isPremade
  const isRetryVal = String(isRetry || '').toLowerCase() === 'true'
  const [method, setMethod] = useState<string>(isAutoUpiFlow ? PAYMENT_METHODS.UPI : PAYMENT_METHODS.ACH)
  const hasAutoInitiatedRef = useRef(false)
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
  const pollIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const pollStartRef = useRef<number>(0)
  const lastStatusPendingRef = useRef<boolean | null>(null)
  const [waitingReason, setWaitingReason] = useState<WaitingReason>('polling')
  const [consentId, setConsentId] = useState<string | null>(null)
  const [consentDrawerOpen, setConsentDrawerOpen] = useState(false)
  const currentMember = useMembersStore((s) => s.currentMember)
  const { paymentCompleted } = useLocalSearchParams();
  const paymentCompletedValue = String(paymentCompleted || '').toLowerCase() === 'true'
  const effectiveOrderId = useMemo(() => flowOrderId || orderId, [flowOrderId, orderId])
  const effectiveTransactionId = useMemo(() => flowTransactionId || transactionId, [flowTransactionId, transactionId])
  const effectiveInvestmentType = useMemo(() => flowInvestmentType || investmentType, [flowInvestmentType, investmentType])

  const amountNumber = parseFloat(amount || '0')

  const showLoadingModal = (message: string) => {
    if (isAutoUpiFlow) return
    setModalMessage(message)
    setModalLoading(true)
    setModalVisible(true)
  }

  const showSuccessModal = (message: string) => {
    if (isAutoUpiFlow) return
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

  const stopPolling = () => {
    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current)
      pollIntervalRef.current = null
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
        queryClient.invalidateQueries({ queryKey: holdingsKey.holdings })
        queryClient.invalidateQueries({ queryKey: investorKeys.all })
        queryClient.invalidateQueries({ queryKey: transactionsKey.transactions })
        const { isFromGoalFlow, setLinkingOrderId, preselectedGoalIdForInvestment, setPreselectedGoalIdForInvestment } = useGoalsStore.getState()
        if (preselectedGoalIdForInvestment && effectiveOrderId) {
          try {
            await updateGoalOrders(preselectedGoalIdForInvestment, { linkOrderIds: [effectiveOrderId], unlinkOrderIds: [] })
            queryClient.invalidateQueries({ queryKey: goalKeys.all })
          } catch (linkErr: any) {
            showMessage({ type: 'error', message: linkErr?.message || 'Order created but failed to link to goal' })
          }
          setPreselectedGoalIdForInvestment(null)
          showSuccessModal('Invested and linked to goal!')
          setTimeout(() => {
            router.dismissAll()
            router.push('/(tabs)/(goals)')
          }, 1200)
          return
        }
        if (isFromGoalFlow) {
          setLinkingOrderId(effectiveOrderId)
          showSuccessModal('Investment created! Returning to goal...')
          setTimeout(() => {
            router.dismissAll()
            router.push('/(goals)/add-member-goals')
          }, 1200)
          return
        }
        showSuccessModal('Payment successful!')
        setTimeout(() => {
          router.replace({
            pathname: '/(payments)/payment-success',
            params: {
              orderId: effectiveOrderId,
              investmentType: effectiveInvestmentType,
              ...(bundleId ? { bundleId } : {}),
            },
          })
        }, 1200)
      } else {
        hideModal()
        stopPolling()
        showMessage({ type: 'error', message: 'Order completion failed' })
        await clearPersistedFlowState()
        router.dismissAll()
      }
    },
    onError: async (err: any) => {
      hideModal()
      stopPolling()
      showMessage({ type: 'error', message: err.message || 'Order completion failed' })
      await clearPersistedFlowState()
      router.dismissAll()
    },
  })

  const initiatePaymentMutation = useMutation({
    mutationFn: async (vars?: { consentId?: string }) => {
      if (!effectiveOrderId) {
        throw new Error('Missing order context for payment')
      }

      // Prefer the id passed by the just-verified drawer over stale React state.
      const effectiveConsentId = vars?.consentId ?? consentId

      if (isRetryVal) {
        // Retry re-places the order at the AMC (assigns a fresh mfPurchaseReferenceId)
        // before we create a new payment. Consent was captured on the original order.
        showLoadingModal('Retrying your order...')
        const retryResp = await retryMFPurchase({ orderId: effectiveOrderId })
        if (!retryResp?.status) throw new Error('Retry failed')
      } else if (!isConsentUpdated) {
        if (!effectiveConsentId) {
          throw new Error('Consent not verified. Please complete the OTP step.')
        }
        showLoadingModal('Updating order consent...')
        const consentResp = await OrderConsentUpdation({ orderId: effectiveOrderId, consentId: effectiveConsentId })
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
      setWaitingReason('polling')
      hasAutoFinalizeTriggered.current = false
      lastStatusPendingRef.current = null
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
      const result = await WebBrowser.openBrowserAsync(paymentResp.tokenUrl)
      // If finalize already fired via the poller, do nothing.
      if (hasAutoFinalizeTriggered.current) return
      // Browser closed without a confirmed finalize. Stop polling and let the user
      // decide via the fallback buttons on the gateway step.
      if (result?.type === 'cancel' || result?.type === 'dismiss') {
        stopPolling()
        hideModal()
        setWaitingReason('awaiting-user')
      }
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

        if (persisted?.step && persisted?.method && persisted.orderId === orderId) {
          setFlowOrderId(persisted.orderId)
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

        if (persisted?.orderId && persisted.orderId !== orderId) {
          await clearPersistedFlowState()
        }

        // If returning from payment gateway, skip review-status fetch and move to finalize path.
        if (paymentCompletedValue) {
          setStep('gateway')
          setIsHydrated(true)
          return
        }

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

        showLoadingModal('Preparing your order...')
        const start = Date.now()
        let review = await getMFOrderReviewStatus(effectiveOrderId);
        while (!review?.isReviewCompleted && Date.now() - start < REVIEW_POLL_MAX_MS) {
          await new Promise((resolve) => setTimeout(resolve, REVIEW_POLL_INTERVAL_MS))
          review = await getMFOrderReviewStatus(effectiveOrderId);
        }
        hideModal()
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
    if (step !== 'gateway' || !isHydrated || waitingReason !== 'polling') return
    if (hasAutoFinalizeTriggered.current) return

    setIsPolling(true)
    showLoadingModal('Fetching Payment Status..')
    pollStartRef.current = Date.now()

    const tick = async () => {
      if (hasAutoFinalizeTriggered.current) {
        stopPolling()
        return
      }
      if (Date.now() - pollStartRef.current > POLLING_MAX_MS) {
        stopPolling()
        setIsPolling(false)
        hideModal()
        setWaitingReason('awaiting-user')
        return
      }
      try {
        const status = await getOrderStatus(effectiveOrderId)
        lastStatusPendingRef.current = Boolean(status?.isPaymentPending)
        if (status && !status.isPaymentPending && !hasAutoFinalizeTriggered.current) {
          hasAutoFinalizeTriggered.current = true
          stopPolling()
          setIsPolling(false)
          finalizeMutation.mutate()
        }
      } catch (err) {
        console.error('Polling error:', err)
      }
    }

    pollIntervalRef.current = setInterval(tick, POLLING_M_SEC)

    return () => {
      stopPolling()
      setIsPolling(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, isHydrated, waitingReason, effectiveOrderId])

  // Auto-complete payment if paymentCompleted param is present
  useEffect(() => {
    if (!isHydrated) return
    if (paymentCompletedValue && step === 'gateway' && !hasAutoFinalizeTriggered.current) {
      hasAutoFinalizeTriggered.current = true
      finalizeMutation.mutate()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentCompletedValue, step, isHydrated]);

  // Auto-UPI flow (LUMPSUM & PREMADE): once we've hydrated into 'processing', fire consent + payment.
  useEffect(() => {
    if (!isHydrated || !isAutoUpiFlow || step !== 'processing') return
    if (hasAutoInitiatedRef.current) return
    if (initiatePaymentMutation.isPending) return
    hasAutoInitiatedRef.current = true
    setMethod(PAYMENT_METHODS.UPI)
    if (!isRetryVal && !isConsentUpdated && !consentId) {
      setConsentDrawerOpen(true)
      return
    }
    initiatePaymentMutation.mutate(undefined)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHydrated, isAutoUpiFlow, step]);

  // For auto-UPI flows, never surface the fallback buttons. If the browser
  // was dismissed or polling timed out, silently resume polling instead.
  useEffect(() => {
    if (!isAutoUpiFlow) return
    if (step !== 'gateway') return
    if (waitingReason !== 'awaiting-user') return
    hasAutoFinalizeTriggered.current = false
    setWaitingReason('polling')
  }, [isAutoUpiFlow, step, waitingReason]);

  // Main payment flow
  const handleCompletePayment = () => {
    if (!isRetryVal && !isConsentUpdated && !consentId) {
      setConsentDrawerOpen(true)
      return
    }
    initiatePaymentMutation.mutate(undefined)
  };

  const handleConsentVerified = (verifiedConsentId: string) => {
    setConsentId(verifiedConsentId)
    setConsentDrawerOpen(false)
    initiatePaymentMutation.mutate({ consentId: verifiedConsentId })
  };

  const handleAlreadyPaid = () => {
    if (lastStatusPendingRef.current === false && !hasAutoFinalizeTriggered.current) {
      hasAutoFinalizeTriggered.current = true
      finalizeMutation.mutate()
      return
    }
    hasAutoFinalizeTriggered.current = false
    setWaitingReason('polling')
  }

  const handleTryAgain = () => {
    stopPolling()
    hideModal()
    hasAutoFinalizeTriggered.current = false
    lastStatusPendingRef.current = null
    initiatePaymentMutation.mutate(undefined)
  }

  const handleCancelAndExit = async () => {
    stopPolling()
    hideModal()
    await clearPersistedFlowState()
    router.dismissAll()
  };

  if (isAutoUpiFlow) {
    const confirmStatus: LumpsumStep['status'] =
      step === 'processing' && !initiatePaymentMutation.isPending && !hasAutoInitiatedRef.current
        ? 'pending'
        : step === 'processing' && initiatePaymentMutation.isPending
          ? 'active'
          : 'done'

    const paymentStatus: LumpsumStep['status'] =
      step === 'gateway' && !finalizeMutation.isPending && step !== 'complete'
        ? 'active'
        : step === 'complete' || finalizeMutation.isPending || finalizeMutation.isSuccess
          ? 'done'
          : 'pending'

    const finalizeStatus: LumpsumStep['status'] =
      step === 'complete' || finalizeMutation.isSuccess
        ? 'done'
        : finalizeMutation.isPending
          ? 'active'
          : 'pending'

    const lumpsumSteps: LumpsumStep[] = [
      {
        id: 'confirm',
        title: 'Confirming order',
        subtitle: `Preparing ${constants.CURRENCY_SYMBOL}${amount || '0'} investment`,
        status: confirmStatus,
      },
      {
        id: 'payment',
        title: 'Processing UPI payment',
        subtitle:
          paymentStatus === 'active'
            ? 'Complete the UPI request in your browser.'
            : 'Waiting for payment authorisation.',
        status: paymentStatus,
      },
      {
        id: 'finalize',
        title: 'Finalizing investment',
        subtitle: 'Confirming your order with the AMC.',
        status: finalizeStatus,
      },
    ]

    return (
      <View>
        <LumpsumProcessingSteps steps={lumpsumSteps} />
        <SuccessModal
          visible={modalVisible}
          loading={modalLoading}
          durationSeconds={modalLoading ? 0 : 2}
          message={modalMessage}
        />
        {currentMember?.id ? (
          <ConsentOtpDrawer
            isOpen={consentDrawerOpen}
            onClose={() => {
              setConsentDrawerOpen(false)
              hasAutoInitiatedRef.current = false
            }}
            transactionType="PURCHASE"
            investorId={currentMember.id}
            orderId={effectiveOrderId}
            snapshot={{ amount, method }}
            onVerified={handleConsentVerified}
            title="Confirm investment with OTP"
          />
        ) : null}
      </View>
    )
  }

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

        {step === 'gateway' && waitingReason === 'awaiting-user' && (
          <View style={styles.fallbackBlock}>
            <Text style={styles.fallbackHint}>
              Waiting for payment confirmation. If you&rsquo;ve completed payment in the browser,
              tap below. Otherwise you can try again or cancel.
            </Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleAlreadyPaid}
              disabled={finalizeMutation.isPending}
            >
              <Text style={styles.addButtonText}>I&rsquo;ve completed payment</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={handleTryAgain}
              disabled={initiatePaymentMutation.isPending}
            >
              <Text style={styles.secondaryButtonText}>Try again</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.ghostButton}
              onPress={handleCancelAndExit}
            >
              <Text style={styles.ghostButtonText}>Cancel & go back</Text>
            </TouchableOpacity>
          </View>
        )}
      </Surface>
      <SuccessModal
        visible={modalVisible}
        loading={modalLoading}
        durationSeconds={modalLoading ? 0 : 2}
        message={modalMessage}
      />
      {currentMember?.id ? (
        <ConsentOtpDrawer
          isOpen={consentDrawerOpen}
          onClose={() => setConsentDrawerOpen(false)}
          transactionType="PURCHASE"
          investorId={currentMember.id}
          orderId={effectiveOrderId}
          snapshot={{ amount, method }}
          onVerified={handleConsentVerified}
          title="Confirm investment with OTP"
        />
      ) : null}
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
  fallbackBlock: {
    marginTop: 16,
    gap: 10,
  } as any,
  fallbackHint: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 4,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: ACCENT_COLORS.finhite_green,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  secondaryButtonText: {
    color: ACCENT_COLORS.finhite_green,
    fontWeight: '600',
    fontSize: 15,
  },
  ghostButton: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  ghostButtonText: {
    color: '#64748b',
    fontWeight: '600',
    fontSize: 14,
  },
})

export default ConfirmPayments