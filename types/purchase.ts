export type PurchaseStatus = {
    status: string;
    isPaymentSuccess: boolean;
    isPaymentFailed: boolean;
    isPaymentPending: boolean;
    isOrderSuccess: boolean;
    isOrderComplete: boolean;
    isAwaitingUnitsAllocation: boolean;
    scheduledOn: string | null;
    orders: {
        orderId: string;
        orderStatus: string;
        scheduledOn: string | null;
        isAwaitingUnitsAllocation: boolean;
    }[];
};
