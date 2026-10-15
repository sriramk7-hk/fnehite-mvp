import type { SipFrequencyValue } from '@/enums/funds';
import {
CART_ADD_ERROR, CART_ITEM_TYPE, CART_LIMITS, CART_MODE, CART_STORAGE_KEY, type CartAddErrorType, type CartItemTypeType, type CartModeType
} from '@/constants/cart';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

/**
 * Client cart store. Persisted to AsyncStorage so the cart survives
 * app restarts. The store enforces two invariants:
 *   1. All items in a cart share the same `mode` (LUMPSUM xor SIP).
 *   2. All items in a cart belong to the same `investorId`.
 * `addItem` returns a discriminated result so callers can switch on
 * failure reason without stringly-typed comparisons.
 */

// -------------------- Item types --------------------

type BaseCartItem = {
    itemId: string;              // Local uuid — used to remove/update
    type: CartItemTypeType;
    displayName: string;         // Fund or bundle name shown in the cart list
    amcLogo?: string;            // Optional logo URL for the row
    amount: number;
};

export type CartLumpsumFundItem = BaseCartItem & {
    mode: typeof CART_MODE.LUMPSUM;
    type: typeof CART_ITEM_TYPE.FUND;
    isin: string;
};

export type CartLumpsumBundleItem = BaseCartItem & {
    mode: typeof CART_MODE.LUMPSUM;
    type: typeof CART_ITEM_TYPE.BUNDLE;
    bundleId: string;
};

export type CartSIPFundItem = BaseCartItem & {
    mode: typeof CART_MODE.SIP;
    type: typeof CART_ITEM_TYPE.FUND;
    isin: string;
    mandateId: string;
    mandateName?: string;
    frequency: SipFrequencyValue;
    totalInstallments: number;
    installmentDay?: number;
    startDate?: string;
};

export type CartSIPBundleItem = BaseCartItem & {
    mode: typeof CART_MODE.SIP;
    type: typeof CART_ITEM_TYPE.BUNDLE;
    bundleId: string;
    mandateId: string;
    mandateName?: string;
    frequency: SipFrequencyValue;
    totalInstallments: number;
    installmentDay?: number;
    startDate?: string;
};

export type CartLumpsumItem = CartLumpsumFundItem | CartLumpsumBundleItem;
export type CartSIPItem = CartSIPFundItem | CartSIPBundleItem;
export type CartItem = CartLumpsumItem | CartSIPItem;

// -------------------- Action results --------------------

export type CartAddResult =
    | { ok: true }
    | { ok: false; reason: CartAddErrorType };

// -------------------- Store shape --------------------

type CartState = {
    pendingCheckout: string | null;
    mode: CartModeType | null;
    investorId: string | null;
    items: CartItem[];
};

type CartActions = {
    addItem: (item: CartItem, investorId: string) => CartAddResult;
    updateItem: (itemId: string, patch: Partial<CartItem>) => void;
    removeItem: (itemId: string) => void;
    clear: () => void;
    itemCount: () => number;
};

const initialState: CartState = {
    pendingCheckout: null,
    mode: null,
    investorId: null,
    items: []
};

// Small helper — collision-free enough for a local cart list.
const generateItemId = (): string =>
    `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const useCartStore = create<CartState & CartActions>()(
    persist(
        (set, get) => ({
            ...initialState,

            addItem: (item, investorId) => {
                const state = get();

                if (state.items.length >= CART_LIMITS.MAX_ITEMS) {
                    return { ok: false, reason: CART_ADD_ERROR.CART_FULL };
                }
                if (state.mode !== null && state.mode !== item.mode) {
                    return { ok: false, reason: CART_ADD_ERROR.MODE_CONFLICT };
                }
                if (state.investorId !== null && state.investorId !== investorId) {
                    return { ok: false, reason: CART_ADD_ERROR.INVESTOR_CONFLICT };
                }

                const withId: CartItem = {
                    ...item,
                    itemId: item.itemId || generateItemId()
                };

                set({
                    mode: item.mode,
                    investorId,
                    items: [...state.items, withId]
                });

                return { ok: true };
            },

            updateItem: (itemId, patch) =>
                set((state) => ({
                    items: state.items.map((it) =>
                        it.itemId === itemId ? ({ ...it, ...patch } as CartItem) : it
                    )
                })),

            removeItem: (itemId) =>
                set((state) => {
                    const nextItems = state.items.filter((it) => it.itemId !== itemId);
                    if (nextItems.length === 0) {
                        return { items: [], mode: null, investorId: null };
                    }
                    return { items: nextItems };
                }),

            clear: () => set({ ...initialState }),

            itemCount: () => get().items.length
        }),
        {
            name: CART_STORAGE_KEY,
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({
                pendingCheckout: state.pendingCheckout,
                mode: state.mode,
                investorId: state.investorId,
                items: state.items
            })
        }
    )
);

export { generateItemId };
