import axios from "@/utils/axios";
import { AxiosError } from "axios";

export const fundKeys = {
  individual: ['individual'] as const,
  bundle: ['bundle'] as const,
  sipLists: ['sipLists'] as const,
  pendingOrders: ['pendingOrders'] as const,
  sipUpdateConsent: ['sipUpdateConsent'] as const
};  

export const getIndividualFunds = async () => {
  try {
    const response = await axios.api.get('/fetch/individual/funds');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Individual funds fetch failed')
  }
}

export const getBundledFunds = async () => {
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
    console.log(investorId)
    const response = await axios.api.get(`/fetch/pending/orders/${investorId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Pending orders fetch failed')
  }
}

export const getOrderStatus = async (orderId: string) => {
  try {
    const response = await axios.api.get(`/fetch/order/status/${orderId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Transactions failed')
  }
}

export const updateSIPOrderConsent = async (orderId: string) => {
  try {
    const response = await axios.api.patch('/sip/consent', { orderId });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Transactions failed')
  }
}