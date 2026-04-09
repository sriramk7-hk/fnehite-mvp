import axios from "@/utils/axios";
import { AxiosError } from "axios";

export const investorKeys = {
  all: ['investors'] as const,
  stats: () => [...investorKeys.all, 'stats'] as const,
  investorCompletionStatus: () => [...investorKeys.all, 'investorCompletionStatus'] as const,
  details: () => [...investorKeys.all, 'details'] as const,
};

export const fetchStats = async () => {
  try {
    const response = await axios.api.get('/get/stats');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Stats fetch failed')
  }
}


export const getInvestors = async () => {
  try {
    const response = await axios.api.get('/get/investors');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Investors fetch failed')
  }

}


export const fetchInvestorProfileCompletionStatus = async (investorId: string) => {
  try {
    const response = await axios.api.get(`/get/investor/profile/completion/${investorId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch investor profile completion status')
  }
}

export const fetchBankDetails = async (ifsc: string) => {
  try {
    const response = await axios.api.get(`/fetch/bank-info/byisfc/${ifsc}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch bank details')
  }
}

export const addBankAccount = async (bankObj: any) => {
  try {
    const response = await axios.api.post(`/create/bankaccount`, bankObj);
    return response.data; // expect linked bank object
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to add bank account')
  }
}

export const updateBankAccount = async (investorId: string, accountNumber: string, bankObj: { name?: string; ifsc?: string; accountNumber?: string; isVerified?: boolean }) => {
  try {
    const response = await axios.api.put(`/investor/${investorId}/banks/${encodeURIComponent(accountNumber)}`, bankObj);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to update bank account')
  }
}

export const addAddress = async (investorprofileId: string, addressObj: any) => {
  try {
    const response = await axios.api.post(`/create/address`, { investorprofileId, addressObj });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to add address')
  }
}

export const deleteAddress = async (addressId: string, investorProfileId: string) => {
  try {
    const response = await axios.api.delete(`/delete/address/${addressId}`, { data: { investorProfileId } });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to delete address')
  }
}

export const setPrimaryBankAccount = async (bankId: string, investorProfileId: string) => {
  try {
    const response = await axios.api.patch(`/update/bankaccount/primary/${bankId}`, { investorProfileId });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to set primary bank account')
  }
}

export const deleteBankAccount = async (bankId: string, investorProfileId: string) => {
  try {
    const response = await axios.api.delete(`/delete/bankaccount/${bankId}`, { data: { investorProfileId } });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to delete bank account')
  }
}

export const cancelMandate = async (mandateId: string) => {
  try {
    const response = await axios.api.post(`/mandate/cancel/${mandateId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to cancel mandate');
  }
}