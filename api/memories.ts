import axios from "@/utils/axios";
import { AxiosError } from "axios";
import type { MemoryInvestmentType, MemberRole, TimelineEntryType } from "@/enums/memory";
import { TIMELINE_ENTRY_TYPE } from "@/enums/memory";

export type MemoryAttachment = {
  _id?: string;
  storageKey?: string;
  mediaType?: string;
  mimeType?: string;
};

export type InvestorSummary = {
  id: string;
  name: string;
  role: MemberRole;
  profileImage?: string;
};

export type MemoryEntry = {
  id: string;
  type: typeof TIMELINE_ENTRY_TYPE.MEMORY;
  title: string;
  description?: string;
  date: string;
  attachments?: MemoryAttachment[];
  spentAmount?: number;
  goal?: { id: string; goalName: string; goalCategory: string };
  investor?: InvestorSummary;
};

export type AutoMilestoneEntry = {
  id: string;
  type: typeof TIMELINE_ENTRY_TYPE.AUTO_MILESTONE;
  title: string;
  date: string;
  goalName: string;
  progressPercent: number;
  investor?: InvestorSummary;
};

export type EventEntry = {
  id: string;
  type: typeof TIMELINE_ENTRY_TYPE.EVENT;
  title: string;
  description?: string;
  date: string;
};

export type MemberJoinedEntry = {
  id: string;
  type: typeof TIMELINE_ENTRY_TYPE.MEMBER_JOINED;
  title: string;
  date: string;
  investor: InvestorSummary;
};

export type GoalWonEntry = {
  id: string;
  type: typeof TIMELINE_ENTRY_TYPE.GOAL_WON;
  title: string;
  date: string;
  goal: { id: string; goalName: string; goalCategory: string };
  investor?: InvestorSummary;
};

export type TimelineEntry =
  | MemoryEntry
  | AutoMilestoneEntry
  | EventEntry
  | MemberJoinedEntry
  | GoalWonEntry;

export type TimelineResponse = {
  message: string;
  data: TimelineEntry[];
};

export type FamilyMemoriesOverview = {
  totalMilestones: number;
  description: string;
  byMember: { investorId: string; name: string; count: number }[];
  thisYearCount: number;
  memberProfiles: InvestorSummary[];
};

export type FamilyOverviewResponse = {
  message: string;
  data: FamilyMemoriesOverview;
};

export const memoryKeys = {
  all: ['memories'] as const,
  timeline: (investorId: string) => [...memoryKeys.all, 'timeline', investorId] as const,
  familyTimeline: () => [...memoryKeys.all, 'familyTimeline'] as const,
  goalTimeline: (goalId: string) => [...memoryKeys.all, 'goalTimeline', goalId] as const,
  orderTimeline: (orderId: string) => [...memoryKeys.all, 'orderTimeline', orderId] as const,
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
  orderId?: string;
  investmentType?: MemoryInvestmentType;
  memoryDate?: Date;
}) => {
  try {
    const response = await axios.api.post('/memories/confirm-upload', params);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to confirm upload')
  }
};

export const fetchTimeline = async (investorId: string): Promise<TimelineResponse> => {
  try {
    const response = await axios.api.get(`/memories/timeline/${investorId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch timeline')
  }
};

export const fetchFamilyTimeline = async (): Promise<TimelineResponse> => {
  try {
    const response = await axios.api.get(`/memories/family-timeline`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch family timeline')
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

export const fetchOrderTimeline = async (orderId: string) => {
  try {
    const response = await axios.api.get(`/memories/order-timeline/${orderId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch order timeline')
  }
};

export const fetchFamilyMemoriesOverview = async (): Promise<FamilyOverviewResponse> => {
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
