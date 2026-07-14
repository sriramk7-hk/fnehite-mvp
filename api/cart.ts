import axios from "@/utils/axios";
import { AxiosError } from "axios";
import { CART_API_PATHS } from "@/constants/cart";
import type { CartLumpsumItem, CartSIPItem } from "@/stores/cart-store";

/**
 * API client for the cart checkout endpoints. Payload shapes match the
 * Zod schemas in `fnehite-server/src/validators/cart.ts` — extending
 * either side requires mirroring the change here.
 */

type LumpsumCheckoutPayloadItem =
    | { type: 'FUND'; isin: string; amount: number }
    | { type: 'BUNDLE'; bundleId: string; amount: number };

type SIPCheckoutPayloadItem =
    | { type: 'FUND'; isin: string; amount: number; mandateId: string; frequency: string; totalInstallments: number }
    | { type: 'BUNDLE'; bundleId: string; amount: number; mandateId: string; frequency: string; totalInstallments: number };

type CheckoutResponse = {
    status: string;
    uniqueBundleOrderId: string;
    successCount: number;
    failedItems: Array<{ isin?: string; amount?: number; errors: unknown }>;
};

const toLumpsumPayload = (items: CartLumpsumItem[]): LumpsumCheckoutPayloadItem[] =>
    items.map((it) =>
        it.type === 'FUND'
            ? { type: 'FUND', isin: it.isin, amount: it.amount }
            : { type: 'BUNDLE', bundleId: it.bundleId, amount: it.amount }
    );

const toSIPPayload = (items: CartSIPItem[]): SIPCheckoutPayloadItem[] =>
    items.map((it) =>
        it.type === 'FUND'
            ? {
                  type: 'FUND',
                  isin: it.isin,
                  amount: it.amount,
                  mandateId: it.mandateId,
                  frequency: it.frequency,
                  totalInstallments: it.totalInstallments
              }
            : {
                  type: 'BUNDLE',
                  bundleId: it.bundleId,
                  amount: it.amount,
                  mandateId: it.mandateId,
                  frequency: it.frequency,
                  totalInstallments: it.totalInstallments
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
        const response = await axios.api.post(CART_API_PATHS.CHECKOUT_LUMPSUM, body);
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
        const response = await axios.api.post(CART_API_PATHS.CHECKOUT_SIP, body);
        return response.data;
    } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Cart SIP checkout failed');
    }
}
