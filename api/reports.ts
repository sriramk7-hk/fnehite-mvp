import axios from '@/utils/axios';
import { AxiosError } from 'axios';

export const reportKeys = {
  all: ['reports'] as const,
  investmentReturns: (investorId: string) => [...reportKeys.all, 'investmentReturns', investorId] as const,
  schemeReturns: (investorId: string) => [...reportKeys.all, 'schemeReturns', investorId] as const,
};

export const fetchInvestmentAccountReturns = async (investorId: string) => {
  try {
    const response = await axios.api.get(`/reports/investment-returns/${investorId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch investment account returns');
  }
};