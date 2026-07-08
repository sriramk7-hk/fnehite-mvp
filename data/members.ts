export interface Member {
  id: string;
  name: string;
  profileImage: string;
  pan: string;
  dateOfBirth: string;
  isMember: boolean;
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
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    natureOfAddress?: string;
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

const MEMBER_PORTFOLIO_MENU_ITEMS = {
  ORDERS: "orders",
  HOLDINGS: "holdings",
  ACTIVE_SIP: "activeSip",
  TRANSACTIONS: "transactions"
}

const MEMBER_PORTFOLIO_PAGE_MENU = [
  {
    name: "Pending Orders", value: MEMBER_PORTFOLIO_MENU_ITEMS.ORDERS
  },
  { name: "Holdings", value: MEMBER_PORTFOLIO_MENU_ITEMS.HOLDINGS, inactive: true}
  , {
    name: "SIPs", value: MEMBER_PORTFOLIO_MENU_ITEMS.ACTIVE_SIP,
  }, {
    name: "Transactions", value: MEMBER_PORTFOLIO_MENU_ITEMS.TRANSACTIONS,
  }]

export { MEMBER_PORTFOLIO_MENU_ITEMS, MEMBER_PORTFOLIO_PAGE_MENU }