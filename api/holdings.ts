import axios from "@/utils/axios";
import { AxiosError } from "axios";

export const holdingsKey = {
  holdings: ["holdings"],
}

export const getHoldingsOfInvestor = async (investorId: string) => {
  try {
    const response = await axios.api.get(`/get/holdings/investor/${investorId}`);
    console.log("Holdings response:", response.data);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Holdings failed')
  }
}