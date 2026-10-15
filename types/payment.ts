import type { CollectionOutcome, PurchaseOutcome, PaymentAction, OrderType, PaymentItemStatus } from '@/enums/payment';
import type { SipPlanStatusValue as TransactionPlanStatus } from '@/enums/funds';

export type PaymentSnapshot = {
    requiresReview: boolean;
    checkoutItems: { sourceItemId: string; isin: string; amount: number; orderId: string | null; errors: unknown }[];
    orderId: string;
    investorId: string;
    investmentType: OrderType;
    bundleId: string | null;
    attemptId: string | null;
    collectionOutcome: CollectionOutcome;
    purchaseStatus: PurchaseOutcome;
    allowedActions: PaymentAction[];
    amount: number;
    isConsentUpdated: boolean;
    isReviewCompleted: boolean;
    verificationPending: boolean;
    errorReason: string | null;
    items: {
        orderId: string;
        status: PaymentItemStatus;
        planStatus: TransactionPlanStatus | null;
        isConsentUpdated: boolean;
        amount: number;
        errorCode: string | null;
    }[];
};
