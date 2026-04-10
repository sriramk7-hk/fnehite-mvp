import axios from "@/utils/axios";
import { AxiosError } from "axios";

export const goalKeys = {
  all: ['goals'] as const,
  goalById: (goalId: string) => [...goalKeys.all, goalId] as const,
  investorGoals: (investorId: string) => [...goalKeys.all, investorId] as const,
  investorAchievedGoals: (investorId: string) => [...goalKeys.all, 'achieved', investorId] as const,
  investorTotalGoals: (investorId: string) => [...goalKeys.all, 'total', investorId] as const,
  linkableOrders: (investorId: string) => [...goalKeys.all, 'linkable', investorId] as const,
  goalUpdateAssignments: (goalId: string) => [...goalKeys.all, 'update', goalId] as const,
  familyOverview: () => [...goalKeys.all, 'familyOverview'] as const,
  investorsSummary: () => [...goalKeys.all, 'investorsSummary'] as const,
};

export const fetchGoals = async (investorId: string) => {
  try {
    const response = await axios.api.get(`/goals/get/${investorId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch goals')
  }
}

export const fetchGoalById = async (goalId: string) => {
  try {
    const response = await axios.api.get(`/goals/getbyid/${goalId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch goal')
  }
}

export const createGoal = async (goalObj: any) => {
  try {
    const response = await axios.api.post(`/goals/create`, goalObj);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to create goal')
  }
}

export const updateGoalOrders = async (goalId: string, payload: { linkOrderIds: string[], unlinkOrderIds: string[] }) => {
  try {
    const response = await axios.api.patch(`/goals/update-orders/${goalId}`, payload);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to update goal orders')
  }
}

export const fetchLinkableOrders = async (investorId: string) => {
  try {
    const response = await axios.api.get(`/fetch/orders/linkable/${investorId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch linkable orders')
  }
}



export const fetchTotalGoalsForInvestor = async (investorId: string) => {
  try {
    const response = await axios.api.get(`/goals/get-total-goals/${investorId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch total goals')
  }
}

export const updateGoalTargetDate = async (goalId: string, targetDate: string) => {
  try {
    const response = await axios.api.patch(`/goals/update-target-date/${goalId}`, { targetDate });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to update goal target date')
  }
}

export const fetchAchievedGoals = async (investorId: string) => {
  try {
    const response = await axios.api.get(`/goals/get-achieved/${investorId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch achieved goals')
  }
}

export const cancelGoal = async (goalId: string) => {
  try {
    const response = await axios.api.patch(`/goals/cancel/${goalId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to cancel goal')
  }
}

export const fetchFamilyGoalsOverview = async () => {
  try {
    const response = await axios.api.get(`/goals/overview`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch family goals overview');
  }
}

export const fetchInvestorsWithGoalsSummary = async () => {
  try {
    const response = await axios.api.get(`/goals/summary`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch investors goal summary');
  }
}
