import axios from "@/utils/axios";
import { AxiosError } from "axios";

export async function createMFLumpsumOrder(obj: any) {
    try {
        const response = await axios.api.post('/purchase/lumpsum', obj);
        console.log("Create MF Lumpsum Order:", response.data);
        return response.data;
      } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Create zLumpsum Failed')
      }
}

export async function completeMFOrder(obj: any) {
  try {
    const response = await axios.api.post('/purchase/complete', obj);
    console.log("Complete MF Order:", response.data);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Complete Order Failed')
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