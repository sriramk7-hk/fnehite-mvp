import axios from "@/utils/axios";
import { AxiosError } from "axios";

export const memberKeys = {
  all: ['members'] as const,
  details: () => [...memberKeys.all, 'details'] as const,
};  

export const getMembers = async () => {
  try {
    const response = await axios.api.get('/get/members/byparent');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Members fetch failed')
  }
  
}

export const getMemberById = async (id: string) => {
  try {
    const response = await axios.api.get(`/get/member/info/${id}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Member fetch failed')
  }
}

export const addMember = async (memberObj: { name: string; email: string; phone: string; address: string }) => {
  try {
    const response = await axios.api.post('/create/member', memberObj);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Add member failed')
  }
}

export const editMember = async (id: string, memberObj: Record<string, string>) => {
  try {
    const response = await axios.api.put(`/update/member/${id}`, memberObj);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Edit member failed')
  }
}