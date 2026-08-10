export interface Member {
  id: string;
  name: string;
  profileImage: string;
  pan: string;
  dateOfBirth: string;
  isMember: boolean;
  isMinor?: boolean;
  recordOnly?: boolean;
  guardianInvestorProfileId?: string | null;
  guardianName?: string | null;
  imageUrl: string;
  isPanVerified: boolean;
  investedAmount: number;
  currentValue: number;
  change: number;
  percentChange: number;
  xirr: number;
  emails: Array<{
    id: string;
    email: string;
    isVerified: boolean;
    isPrimary?: boolean;
  }>;
  phones: Array<{
    id: string;
    phoneNumber: string;
    isd: string;
    isVerified: boolean;
    isPrimary?: boolean;
  }>;
  address: {
    id?: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    country: string;
    countryCode?: string;
    postalCode: string;
    natureOfAddress?: string;
    isPrimary?: boolean;
  } | null;
  banks?: Array<{
    id: string;
    primaryAccountHolderName: string;
    bankName: string;
    ifscCode: string;
    branchName: string;
    accountNumber: string;
    isVerified: boolean;
    isPrimary: boolean;
  }>;
  mandates?: Array<{
    id: string;
    mandateType: string;
    mandateName: string;
    bankAccountName: string;
    bankAccountNumber: string;
    bankAccountId: string;
    isActive: boolean;
    maxAmount: number;
    startDate: string;
    endDate: string;
  }>;
}
