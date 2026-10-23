import axios from "@/utils/axios";
import { AxiosError } from "axios";
import type { FundSubCategoryValue, SipCancellationCodeValue } from "@/enums/funds";
import type { PaginatedFundsResponse } from "@/types/fund";
import type { PremadeBundlesResponse } from "@/types/premade";

export type PaginatedFundsParams = {
  page: number;
  limit: number;
  search?: string;
  subCategory?: FundSubCategoryValue;
  sortBy?: 'name';
  sortDir?: 'asc' | 'desc';
};

export type CancelSIPPayload = {
  cancellationCode: SipCancellationCodeValue;
  cancellationReason?: string;
};

export const fundKeys = {
  individual: ['individual'] as const,
  bundle: ['bundle'] as const,
  sipLists: ['sipLists'] as const,
  pendingOrders: ['pendingOrders'] as const,
  sipUpdateConsent: ['sipUpdateConsent'] as const,
  sipCancel: ['sipCancel'] as const,
  paginated: (params: Omit<PaginatedFundsParams, 'page'>) => ['funds', 'paginated', params] as const,
};

export const getIndividualFunds = async () => {
  try {
    const response = await axios.api.get('/fetch/individual/funds');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Individual funds fetch failed')
  }
}

export const getPaginatedFunds = async (params: PaginatedFundsParams): Promise<PaginatedFundsResponse> => {
  try {
    const response = await axios.api.get('/fetch/individual/funds/list', { params });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Fund list fetch failed')
  }
}

export const getBundledFunds = async (): Promise<PremadeBundlesResponse> => {
  try {
    const response = await axios.api.get('/fetch/bundled/funds');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Bundled funds fetch failed')
  }
}

export const getSIPsForInvestor = async (investorId: string) => {
  try {
    const response = await axios.api.get(`/fetch/sips/${investorId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'SIP fetch failed')
  }
}

export const getPendngOrdersForInvestor = async (investorId: string) => {
  try {
    const response = await axios.api.get(`/fetch/pending/orders/${investorId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Pending orders fetch failed')
  }
}

export const getOrderStatus = async (orderId: string): Promise<import("@/types/purchase").PurchaseStatus> => {
  try {
    const response = await axios.api.get(`/fetch/order/status/${orderId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Transactions failed')
  }
}

export const updateSIPOrderConsent = async ({ orderId, consentId }: { orderId: string; consentId: string }) => {
  try {
    const response = await axios.api.patch('/sip/consent', { orderId, consentId });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Transactions failed')
  }
}

export const cancelSIP = async ({ orderId, ...payload }: CancelSIPPayload & { orderId: string }) => {
  try {
    const response = await axios.api.post(`/sip/cancel/${orderId}`, payload);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'SIP cancel failed');
  }
}