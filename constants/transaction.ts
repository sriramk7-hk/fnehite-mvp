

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
    REFUNDED: 'refunded',
    PROCESSING: 'processing'
}

const TRANSACTION_STATUS = {
    PENDING: "pending",
    SUCCESS: "success",
    FAILED: "failed"
}

export { PAYMENT_METHODS, PAYMENT_STATUS, TRANSACTION_STATUS }