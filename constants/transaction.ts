

const PAYMENT_METHODS = {
    ACH: 'ACH',
    WIRE: 'WIRE',
    MANDATE: 'MANDATE',
    UPI: 'UPI'
}

const PAYMENT_STATUS = {
    INITIATED: 'initiated',
    SUCCESS: 'success',
    FAILED: 'failed',
    PENDING: 'pending',
    APPROVED: 'approved',
    SUBMITTED: 'submitted'
}

const TRANSACTION_STATUS = {
    PENDING: "pending",
    SUCCESS: "success",
    FAILED: "failed",
    CANCELLED: "cancelled"
}

export { PAYMENT_METHODS, PAYMENT_STATUS, TRANSACTION_STATUS }