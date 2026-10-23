import axios from "@/utils/axios";
import { AxiosError } from "axios";

export async function createMFLumpsumOrder(obj: any) {
    try {
      const response = await axios.api.post('/purchase/lumpsum', obj);
      console.log("Create MF Lumpsum Order:", response.data);
      return response.data;
    } catch (error: AxiosError | any) {
      throw new Error(error.response?.data?.message || 'Failed to create one-time investment')
    }
}

export async function createMFBatchLumpsumOrder(obj: any) {
    try {
      const response = await axios.api.post('/batch/purchase/lumpsum', obj);
      console.log("Create Batch MF Lumpsum Order:", response.data);
      return response.data;
    } catch (error: AxiosError | any) {
      throw new Error(error.response?.data?.message || 'Failed to create batch investment')
    }
}

export async function createMFBatchSIPOrder(obj: any) {
    try {
        const response = await axios.api.post('/batch/purchase/sip', obj);
        console.log("Create Batch MF SIP Order:", response.data);
        return response.data;
      } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Failed to create SIP investments')
      }
}

export async function completeMFOrder(obj: any): Promise<import("@/types/purchase").PurchaseStatus> {
  try {
    const response = await axios.api.post('/purchase/complete', obj);
    console.log("Complete MF Order:", response.data);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Complete Order Failed')
  }
}

export async function getMFOrderReviewStatus(orderId: string) {
  try {
    const response = await axios.api.get(`/purchase/review/${orderId}`);
    console.log("MF Order Review Status:", response.data);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Complete Order Failed')
  }
}

export async function OrderConsentUpdation(obj: any) {
  try {
    const response = await axios.api.patch('/purchase/consent', obj);
    console.log("Order Consent Updation:", response.data);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Order Consent Updation Failed')
  }
}

export async function CreatePayment(obj: any) {
  try {
    const response = await axios.api.post('/purchase/payment', obj);
    console.log("Create Payment:", response.data);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Create Payment Failed')
  }
}

export async function retryMFPurchase(obj: any) {
  try {
    const response = await axios.api.post('/purchase/retry', obj);
    console.log("Retry MF Purchase:", response.data);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Retry Purchase Failed')
  }
}

export async function createMFSIP(obj: any) {
  try {
    const response = await axios.api.post('/purchase/sip', obj);
    console.log("Create MF SIP:", response.data);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Create SIP Failed')
  }
}

export async function createMFRedemption(obj: any) {
  try {
    const response = await axios.api.post('/redemption/create', obj);
    console.log("Create MF Redemption:", response.data);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Create Redemption Failed')
  }
}

export async function completeMFRedemption(obj: any) {
  try {
    const response = await axios.api.post('/redemption/complete', obj);
    console.log("Complete MF Redemption:", response.data);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Complete Redemption Failed')
  }
}
