/**
 * Cart-related constants for the client. Mirrors the server-side
 * `src/enums/cart.ts` and `src/constants/cart.ts` — extending either side
 * requires mirroring the change here to keep types aligned.
 * Every enum-like value uses `as const` + a derived literal type so no
 * component ever accepts a bare string.
 */

const CART_MODE = {
    LUMPSUM: 'LUMPSUM',
    SIP: 'SIP'
} as const;

const CART_ITEM_TYPE = {
    FUND: 'FUND',
    BUNDLE: 'BUNDLE'
} as const;

const CART_STORAGE_KEY = 'finhite.cart.v1';

const CART_LIMITS = {
    MIN_ITEMS: 1,
    MAX_ITEMS: 20
} as const;

const CART_API_PATHS = {
    CHECKOUT_LUMPSUM: '/cart/checkout/lumpsum',
    CHECKOUT_SIP: '/cart/checkout/sip'
} as const;

const CART_ADD_ERROR = {
    MODE_CONFLICT: 'MODE_CONFLICT',
    INVESTOR_CONFLICT: 'INVESTOR_CONFLICT',
    CART_FULL: 'CART_FULL'
} as const;

const CART_COPY = {
    ADDED_TOAST: 'Added to cart',
    UPDATED_TOAST: 'Cart updated',
    REMOVED_TOAST: 'Removed from cart',
    CLEARED_TOAST: 'Cart cleared',
    MODE_CONFLICT_TITLE: 'Different investment type in cart',
    MODE_CONFLICT_BODY: 'Your cart currently holds items of a different investment type. Clear the cart to add this item, or check out first.',
    INVESTOR_CONFLICT_TITLE: 'Different member in cart',
    INVESTOR_CONFLICT_BODY: 'Your cart currently holds items for a different member. Clear the cart to add this item.',
    CART_FULL_TITLE: 'Cart is full',
    CART_FULL_BODY: `You can add up to ${CART_LIMITS.MAX_ITEMS} items in a single cart.`,
    EMPTY_TITLE: 'Your cart is empty',
    EMPTY_BODY: 'Browse funds and use "Add to Cart" to build a batch of investments.',
    CHECKOUT_CTA: 'Proceed to Checkout',
    CONFIRM_CTA: 'Swipe to Confirm',
    MEMBER_CART_CHIP: 'in cart',
    MEMBER_DETAILS_TITLE: 'Member Details',
    MEMBER_LABEL: 'For',
    MEMBER_UNKNOWN: 'Selected member'
} as const;

export type CartModeType = typeof CART_MODE[keyof typeof CART_MODE];
export type CartItemTypeType = typeof CART_ITEM_TYPE[keyof typeof CART_ITEM_TYPE];
export type CartAddErrorType = typeof CART_ADD_ERROR[keyof typeof CART_ADD_ERROR];

export {
    CART_MODE,
    CART_ITEM_TYPE,
    CART_STORAGE_KEY,
    CART_LIMITS,
    CART_API_PATHS,
    CART_ADD_ERROR,
    CART_COPY
}
