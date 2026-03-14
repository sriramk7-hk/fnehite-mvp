export interface Member {
  id: string;
  name: string;
  pan: string;
  dateOfBirth: string;
  isMember: boolean;
  imageUrl: string;
  isPanVerified: boolean;
  investedAmount: number;
  change: number;
  percentChange: number;
  banks?: Array<{
    primaryAccountHolderName: string;
    bankName: string;
    ifscCode: string;
    branchName: string;
    accountNumber: string;
    isVerified: boolean;
  }>;
}