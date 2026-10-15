import type { SipFrequencyValue } from '@/enums/funds';
import { CART_API_PATHS, CART_ITEM_TYPE } from "@/constants/cart";
import type { CartLumpsumItem, CartSIPItem } from "@/stores/cart-store";
import { AxiosError } from "axios";
import { investmentMutation } from './payment-lifecycle';

/**
 * API client for the cart checkout endpoints. Payload shapes match the
 * Zod schemas in `fnehite-server/src/validators/cart.ts` — extending
 * either side requires mirroring the change here.
 */

type LumpsumCheckoutPayloadItem =
    | { sourceItemId: string; type: typeof CART_ITEM_TYPE.FUND; isin: string; amount: number }
    | { sourceItemId: string; type: typeof CART_ITEM_TYPE.BUNDLE; bundleId: string; amount: number };

type SIPCheckoutPayloadItem =
    | { sourceItemId: string; type: typeof CART_ITEM_TYPE.FUND; isin: string; amount: number; mandateId: string; frequency: SipFrequencyValue; totalInstallments: number; installmentDay?: number; startDate?: string }
    | { sourceItemId: string; type: typeof CART_ITEM_TYPE.BUNDLE; bundleId: string; amount: number; mandateId: string; frequency: SipFrequencyValue; totalInstallments: number; installmentDay?: number; startDate?: string };

type CheckoutResponse = {
    status: string;
    uniqueBundleOrderId: string;
    successCount: number;
    requiresVerification?: boolean;
    failedItems: Array<{ isin?: string; amount?: number; errors: unknown }>;
};

const toLumpsumPayload = (items: CartLumpsumItem[]): LumpsumCheckoutPayloadItem[] =>
    items.map((it) =>
        it.type === CART_ITEM_TYPE.FUND
            ? { sourceItemId: it.itemId, type: CART_ITEM_TYPE.FUND, isin: it.isin, amount: it.amount }
            : { sourceItemId: it.itemId, type: CART_ITEM_TYPE.BUNDLE, bundleId: it.bundleId, amount: it.amount }
    );

const toSIPPayload = (items: CartSIPItem[]): SIPCheckoutPayloadItem[] =>
    items.map((it) =>
        it.type === CART_ITEM_TYPE.FUND
            ? {
                  sourceItemId: it.itemId,
                  type: CART_ITEM_TYPE.FUND,
                  isin: it.isin,
                  amount: it.amount,
                  mandateId: it.mandateId,
                  frequency: it.frequency,
                  totalInstallments: it.totalInstallments, installmentDay: it.installmentDay, startDate: it.startDate
              }
            : {
                  sourceItemId: it.itemId,
                  type: CART_ITEM_TYPE.BUNDLE,
                  bundleId: it.bundleId,
                  amount: it.amount,
                  mandateId: it.mandateId,
                  frequency: it.frequency,
                  totalInstallments: it.totalInstallments, installmentDay: it.installmentDay, startDate: it.startDate
              }
    );

export async function createCartLumpsumOrder(payload: {
    investorId: string;
    items: CartLumpsumItem[];
}): Promise<CheckoutResponse> {
    try {
        const body = {
            investorId: payload.investorId,
            items: toLumpsumPayload(payload.items)
        };
        const response = { data: await investmentMutation<CheckoutResponse>(CART_API_PATHS.CHECKOUT_LUMPSUM, body) };
        return response.data;
    } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Cart lumpsum checkout failed');
    }
}

export async function createCartSIPOrder(payload: {
    investorId: string;
    items: CartSIPItem[];
}): Promise<CheckoutResponse> {
    try {
        const body = {
            investorId: payload.investorId,
            items: toSIPPayload(payload.items)
        };
        const response = { data: await investmentMutation<CheckoutResponse>(CART_API_PATHS.CHECKOUT_SIP, body) };
        return response.data;
    } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Cart SIP checkout failed');
    }
}
