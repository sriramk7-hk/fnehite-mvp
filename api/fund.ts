import axios from "@/utils/axios";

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
