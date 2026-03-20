import axios from "@/utils/axios";
import { AxiosError } from "axios";

export const mandateKeys = {
	all: ['mandates'] as const,
	details: () => [...mandateKeys.all, 'details'] as const,
};

export const createMandate = async (mandateObj: any) => {
	try {
		const response = await axios.api.post('/mandate/create', mandateObj);
		return response.data;
	} catch (error: AxiosError | any) {
		throw new Error(error.response?.data?.message || 'Failed to create mandate');
	}
}

export const getMandatesByInvestorId = async (investorId: string) => {
	try {
		const response = await axios.api.get(`/mandate/get/all/${investorId}`);
		return response.data;
	} catch (error: AxiosError | any) {
		throw new Error(error.response?.data?.message || 'Failed to fetch mandates');
	}
}

export const getMandateById = async (mandateId: string) => {
	try {
		const response = await axios.api.get(`/mandate/get/${mandateId}`);
		return response.data;
	} catch (error: AxiosError | any) {
		throw new Error(error.response?.data?.message || 'Failed to fetch mandate');
	}
}

export const authorizeMandate = async (mandateId: string) => {
	try {
		console.log("Authorizing mandate with ID:", mandateId);
		const response = await axios.api.post(`/mandate/authorize`, { mandateId });
		return response.data;
	} catch (error: AxiosError | any) {
		throw new Error(error.response?.data?.message || 'Failed to authorize mandate');
	}
}

export const cancelMandate = async (mandateId: string) => {
	try {
		const response = await axios.api.post(`/mandate/cancel`, { mandateId });
		return response.data;
	} catch (error: AxiosError | any) {
		throw new Error(error.response?.data?.message || 'Failed to cancel mandate');
	}
}
