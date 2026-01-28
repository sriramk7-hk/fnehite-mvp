import axios from "@/utils/axios";
import storage from "@/utils/storage";
import { AxiosError } from "axios";
import { router } from "expo-router";

export const getCountries = async () => {
  try {
    const response = await axios.api.get('/fetch/countries');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Countries fetch failed')
  }
  
}

export const getStates = async () => {
  try {
    const response = await axios.api.get('/fetch/states');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'States fetch failed')
  }
  
}