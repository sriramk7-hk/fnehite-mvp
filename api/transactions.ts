import axios from "@/utils/axios";
import { AxiosError } from "axios";

export const transactionsKey = {
  transactions: ["transactions"],
}

export const getTransactionsOfInvestor = async (investorId: string) => {
  try {
    const response = await axios.api.get(`/get/transactions/investor/${investorId}`);
    console.log("Transactions response:", response.data);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Transactions failed')
  }
}