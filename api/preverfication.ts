import axios from "@/utils/axios";
import { AxiosError } from "axios";


export const postPreVerification = async (obj: any) => {
  try {
    const response = await axios.api.post('/preverification', obj);
    console.log("Pre-verification response:", response.data);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Pre Verification failed')
  }
}