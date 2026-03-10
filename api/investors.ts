import axios from "@/utils/axios";
import { AxiosError } from "axios";

export const investorKeys = {
  all: ['investors'] as const,
  details: () => [...investorKeys.all, 'details'] as const,
};  

export const getInvestors = async () => {
  try {
    const response = await axios.api.get('/get/investors');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Investors fetch failed')
  }
  
}