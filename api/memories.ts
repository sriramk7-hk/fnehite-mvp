import axios from "@/utils/axios";
import { AxiosError } from "axios";

export const memoryKeys = {
  all: ['memories'] as const,
  timeline: (investorId: string) => [...memoryKeys.all, 'timeline', investorId] as const,
  goalTimeline: (goalId: string) => [...memoryKeys.all, 'goalTimeline', goalId] as const,
  familyOverview: () => [...memoryKeys.all, 'familyOverview'] as const,
  investorsSummary: () => [...memoryKeys.all, 'investorsSummary'] as const,
};

export const requestUploadUrl = async (params: { investorId: string; fileType: string; fileName: string }) => {
  try {
    const response = await axios.api.post('/memories/request-upload', params);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to request upload URL')
  }
};

export const confirmUpload = async (params: { 
  mediaId: string; 
  investorId: string; 
  title: string; 
  description?: string; 
  goalId?: string;
  memoryDate?: Date;
}) => {
  try {
    const response = await axios.api.post('/memories/confirm-upload', params);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to confirm upload')
  }
};

export const fetchTimeline = async (investorId: string) => {
  try {
    const response = await axios.api.get(`/memories/timeline/${investorId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch timeline')
  }
};

export const fetchGoalTimeline = async (goalId: string) => {
  try {
    const response = await axios.api.get(`/memories/goal-timeline/${goalId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch goal timeline')
  }
};

export const fetchFamilyMemoriesOverview = async () => {
    try {
        const response = await axios.api.get(`/memories/overview`);
        return response.data;
    } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Failed to fetch family memories overview');
    }
}

export const fetchInvestorsWithMemoriesSummary = async () => {
    try {
        const response = await axios.api.get(`/memories/summary`);
        return response.data;
    } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Failed to fetch memories summary');
    }
}

