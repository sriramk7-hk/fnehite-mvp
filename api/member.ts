import axios from "@/utils/axios";
import { AxiosError } from "axios";

export const memberKeys = {
  all: ['members'] as const,
  details: () => [...memberKeys.all, 'details'] as const,
  nominees: (memberId: string) => [...memberKeys.all, 'nominees', memberId] as const,
};

export const getGuardianCandidates = async (): Promise<{ message: string; candidates: Array<{ investorProfileId: string; name: string; userType?: string; pan?: string; dateOfBirth?: string; }> }> => {
  try {
    const response = await axios.api.get('/get/guardian/candidates');
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch guardian candidates')
  }
}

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

export const addMember = async (memberObj: any) => {
  try {
    const response = await axios.api.post('/create/member', memberObj);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Add member failed')
  }
}

export const editMember = async (id: string, memberObj: any) => {
  try {
    const response = await axios.api.patch(`/update/member/${id}`, memberObj);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Edit member failed')
  }
}

export const deleteEmail = async (emailId: string, investorProfileId: string) => {
  try {
    const response = await axios.api.delete(`/delete/email/${emailId}`, { data: { investorProfileId } });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to delete email')
  }
}

export const deletePhone = async (phoneId: string, investorProfileId: string) => {
  try {
    const response = await axios.api.delete(`/delete/phone/${phoneId}`, { data: { investorProfileId } });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to delete phone')
  }
}

export const addEmail = async (params: { investorProfileId: string; investorProfileIdDb: string; email: string }) => {
  try {
    const response = await axios.api.post('/create/email', params);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to add email');
  }
};

export const setPrimaryEmail = async (emailId: string, investorProfileId: string) => {
  try {
    const response = await axios.api.patch(`/update/email/primary/${emailId}`, { investorProfileId });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to set primary email');
  }
};

export const addPhone = async (params: { investorProfileId: string; investorProfileIdDb: string; mobileNumber: string }) => {
  try {
    const response = await axios.api.post('/create/phone', params);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to add phone number');
  }
};

export const setPrimaryPhone = async (phoneId: string, investorProfileId: string) => {
  try {
    const response = await axios.api.patch(`/update/phone/primary/${phoneId}`, { investorProfileId });
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to set primary phone');
  }
};

export const requestPhotoUpload = async (params: { memberId: string; fileType: string; fileName: string }) => {
  try {
    const response = await axios.api.post('/members/request-photo-upload', params);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to request photo upload URL');
  }
};

export const confirmPhotoUpload = async (params: { memberId: string; mediaId: string; storageKey: string }) => {
  try {
    const response = await axios.api.post('/members/confirm-photo-upload', params);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to confirm photo upload');
  }
};

export type NomineePayload = {
  memberId: string;
  name: string;
  relationship: string;
  dateOfBirth: string;
  pan?: string;
  email?: string;
  mobileNumber?: string;
  idType?: string;
  addressSameAsSelf?: boolean;
  guardianName?: string;
  guardianPan?: string;
  slot: 1 | 2 | 3;
  allocationPercentage: number;
};

export type Nominee = {
  _id: string;
  relatedPartyId: string;
  name: string;
  relationship: string;
  dateOfBirth?: string;
  pan?: string;
  guardianName?: string;
  guardianPan?: string;
  email?: string;
  mobileNumber?: string;
  idType?: string;
  addressSameAsSelf?: boolean;
  isMinor?: boolean;
  isActive: boolean;
  slot: 1 | 2 | 3 | null;
  allocationPercentage: number | null;
};

export const addNominee = async (payload: NomineePayload) => {
  try {
    const response = await axios.api.post('/create/nominee', payload);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to add nominee');
  }
};

export const updateNominee = async (
  nomineeId: string,
  payload: Partial<Pick<NomineePayload, 'slot' | 'allocationPercentage' | 'email' | 'mobileNumber'>>
) => {
  try {
    const response = await axios.api.patch(`/update/nominee/${nomineeId}`, payload);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to update nominee');
  }
};

export const getNomineesByMember = async (memberId: string): Promise<{ message: string; nominees: Nominee[] }> => {
  try {
    const response = await axios.api.get(`/get/nominees/${memberId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to fetch nominees');
  }
};

export const deactivateNominee = async (nomineeId: string) => {
  try {
    const response = await axios.api.patch(`/deactivate/nominee/${nomineeId}`);
    return response.data;
  } catch (error: AxiosError | any) {
    throw new Error(error.response?.data?.message || 'Failed to deactivate nominee');
  }
};