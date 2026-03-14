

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

export { PAYMENT_METHODS, PAYMENT_STATUS }