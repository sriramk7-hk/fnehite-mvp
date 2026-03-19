import axios from "@/utils/axios";
import { AxiosError } from "axios";

export const fundKeys = {
  individual: ['individual'] as const,
  bundle: ['bundle'] as const,
};  

export const getIndividualFunds = async () => {
  try {
    const response = await axios.api.get('/fetch/individual/funds');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Countries fetch failed')
  }
}

export const getBundledFunds = async () => {
   try {
    const response = await axios.api.get('/fetch/bundled/funds');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Countries fetch failed')
  }
}

export const getSIPsForInnvestors = async () => {
   try {
    const response = await axios.api.get('/fetch/sips');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Countries fetch failed')
  }
}