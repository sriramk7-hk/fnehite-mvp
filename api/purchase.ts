import axios from "@/utils/axios";
import { AxiosError } from "axios";
import { investmentMutation } from './payment-lifecycle';

export async function createMFLumpsumOrder(obj: any) {
    try {
      const response = { data: await investmentMutation('/purchase/lumpsum', obj) };
      return response.data;
    } catch (error: AxiosError | any) {
      throw new Error(error.response?.data?.message || 'Create zLumpsum Failed')
    }
}

export async function createMFBatchLumpsumOrder(obj: any) {
    try {
      const response = { data: await investmentMutation('/batch/purchase/lumpsum', obj) };
      return response.data;
    } catch (error: AxiosError | any) {
      throw new Error(error.response?.data?.message || 'Create zLumpsum Failed')
    }
}

export async function createMFBatchSIPOrder(obj: any) {
    try {
        const response = { data: await investmentMutation('/batch/purchase/sip', obj) };
        return response.data;
      } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Create zLumpsum Failed')
      }
}

export async function completeMFOrder(obj: any) {
  try {
    const response = await axios.api.post('/purchase/complete', obj);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Complete Order Failed')
  }
}

export async function getMFOrderReviewStatus(orderId: string) {
  try {
    const response = await axios.api.get(`/purchase/review/${orderId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Complete Order Failed')
  }
}

export async function OrderConsentUpdation(obj: any) {
  try {
    const response = await axios.api.patch('/purchase/consent', obj);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Order Consent Updation Failed')
  }
}

export async function CreatePayment(obj: any) {
  try {
    const response = { data: await investmentMutation('/purchase/payment', obj) };
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Create Payment Failed')
  }
}

export async function retryMFPurchase(obj: any) {
  try {
    const response = { data: await investmentMutation('/purchase/retry', obj) };
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Retry Purchase Failed')
  }
}

export async function createMFSIP(obj: any) {
  try {
    const response = { data: await investmentMutation('/purchase/sip', obj) };
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Create SIP Failed')
  }
}

export async function createMFRedemption(obj: any) {
  try {
    const response = await axios.api.post('/redemption/create', obj);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Create Redemption Failed')
  }
}

export async function completeMFRedemption(obj: any) {
  try {
    const response = await axios.api.post('/redemption/complete', obj);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Complete Redemption Failed')
  }
}