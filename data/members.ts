export interface Member {
  id: string;
  name: string;
  pan: string;
  isMember: boolean;
  imageUrl: string;
  banks?: Array<{
    primaryAccountHolderName: string;
    bankName: string;
    ifscCode: string;
    branchName: string;
    accountNumber: string;
    isVerified: boolean;
  }>;
}