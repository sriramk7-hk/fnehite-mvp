// Mirrors the payment contract in fnehite-server/src/enums/transaction.ts.
// Keep wire values aligned when changing either repository.
import { ORDER_TYPE } from '@/constants/fund';

export const ORDER_STATUS = {
    UNDER_REVIEW: "under_review",
    PENDING: "pending",
    CONFIRMED: "confirmed",
    SUBMITTED: "submitted",
    SUCCESSFUL: "successful",
    FAILED: "failed",
    CANCELLED: "cancelled",
    REVERSED: "reversed"
} as const;

export const PAYMENT_STATUS = {
    CREATING: 'creating',
    UNKNOWN: 'unknown',
    REJECTED: 'rejected',
    INITIATED: 'initiated',
    SUCCESS: 'success',
    FAILED: 'failed',
    PENDING: 'pending',
    APPROVED: 'approved',
    SUBMITTED: 'submitted'
} as const;

export const PAYMENT_METHODS = {
    NETBANKING: 'NETBANKING',
    ACH: 'ACH',
    WIRE: 'WIRE',
    MANDATE: 'MANDATE',
    UPI: 'UPI'
} as const;

export const MANDATE_STATUS = {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    PENDING_AUTH: 'pending_auth'
} as const;

export const COLLECTION_OUTCOME = {
    NOT_STARTED: 'not_started',
    PENDING: 'pending',
    RECEIVED: 'received',
    FAILED: 'failed',
    UNRESOLVED: 'unresolved',
} as const;

export const PURCHASE_OUTCOME = {
    PROCESSING: 'processing',
    COMPLETED: 'completed',
    FAILED: 'failed',
    PARTIAL: 'partial',
    UNRESOLVED: 'unresolved',
} as const;

export const PAYMENT_ACTION = {
    CHECK_STATUS: 'check_status',
    RETURN_TO_ORDERS: 'return_to_orders',
    CONSENT: 'consent',
    PAY: 'pay',
    RESUME: 'resume',
    RETRY: 'retry',
    ACCEPT_SELECTION: 'accept_selection',
} as const;

export const PAYMENT_ITEM_STATUS = { ...ORDER_STATUS, UNKNOWN: 'unknown' } as const;
export const PAYMENT_STEP_STATUS = {
    PENDING: 'pending',
    ACTIVE: 'active',
    DONE: 'done',
    FAILED: 'failed',
} as const;
export const PAYMENT_STEP_ID = {
    CONFIRM: 'confirm',
    PAYMENT: 'payment',
    FINALIZE: 'finalize',
} as const;
export type CollectionOutcome = (typeof COLLECTION_OUTCOME)[keyof typeof COLLECTION_OUTCOME];
export type PurchaseOutcome = (typeof PURCHASE_OUTCOME)[keyof typeof PURCHASE_OUTCOME];
export type PaymentAction = (typeof PAYMENT_ACTION)[keyof typeof PAYMENT_ACTION];
export type OrderType = (typeof ORDER_TYPE)[keyof typeof ORDER_TYPE];
export type PaymentStatus = (typeof PAYMENT_STATUS)[keyof typeof PAYMENT_STATUS];
export type PaymentMethod = (typeof PAYMENT_METHODS)[keyof typeof PAYMENT_METHODS];
export type PaymentItemStatus = (typeof PAYMENT_ITEM_STATUS)[keyof typeof PAYMENT_ITEM_STATUS];
export type PaymentStepStatus = (typeof PAYMENT_STEP_STATUS)[keyof typeof PAYMENT_STEP_STATUS];
export type PaymentStepId = (typeof PAYMENT_STEP_ID)[keyof typeof PAYMENT_STEP_ID];

export const CONSENT_TYPE = {
    PURCHASE: "PURCHASE",
    SIP: "SIP",
    REDEMPTION: "REDEMPTION",
} as const;

export const CONSENT_STATUS = {
    PENDING: "pending",
    VERIFIED: "verified",
    FAILED: "failed",
    EXPIRED: "expired",
} as const;
export type ConsentType = (typeof CONSENT_TYPE)[keyof typeof CONSENT_TYPE];
export type ConsentStatus = (typeof CONSENT_STATUS)[keyof typeof CONSENT_STATUS];
export type MandateStatus = (typeof MANDATE_STATUS)[keyof typeof MANDATE_STATUS];
