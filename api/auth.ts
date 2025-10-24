import axios from "@/utils/axios";
import storage from "@/utils/storage";
import authConstants from "@/constants/auth";
import * as authType from '@/types/auth';
import { AxiosError } from "axios";
import { router } from "expo-router";


export const userKeys = {
  all: ['user'] as const,
  details: () => [...userKeys.all, 'details'] as const,
};


const Register = async (registerObj: authType.RegisterObj): Promise<any> => {
  try {
    let { userName, email, password } = registerObj;
    const response = await axios.api.post('/create/user', { userName, email, password });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Registration failed')
  }
}

const login = async (credentials: authType.LoginCredentials): Promise<any> => {
  try {
    let { userId, password } = credentials;
    const response = await axios.api.post('/login', { userId, password });
    if (response.status === 200 && response.data.token) {
      axios.setAuthToken(response.data.token, response.data.refresh_token);
    }
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Login failed')
  }
}

const logout = async () => {
  axios.removeAuthToken();
  router.replace("/(auth)/login")
}

const getUserDetailsById = async (id: string) => {
  const response = await axios.api.get(`/get/user/info/bytoken/${id}`);
  return response.data;
}

const getUserDetailsByToken = async () => {
  const response = await axios.api.get(`/get/user/infobytoken`);
  return response.data;
}

export default { login, logout, getUserDetailsById, Register, getUserDetailsByToken };