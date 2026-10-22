import { Gender } from "@/components/gender-toggle";

type User = {
  id?: string;
  _id?: string;
  userId?: string;
  userName?: string;
  email?: string;
  profileImage?: string;
  createdAt?: string;
  registrationYear: number | null;
} | null;
type LoginCredentials = { userId: string; password: string };

type AuthContextType = {
  user: User;
  login: () => void;
  logout: () => void;
  isLoading: boolean;
  isLoggedIn?: boolean;
};

type RegistrationGender = Gender | "other" | "transgender";

type RegisterObj = {
    firstName: string;
    lastName: string;
    email: string;
    mobileNumber: string;
    birthday: string;
    gender: RegistrationGender;
    employmentStatus: string;
    occupation: string;
    wealthSource: string;
    annualIncome: string;
    politicallyExposed: string;
    investingExperience: string;
    investingTimeline: string;
    riskTolerance: string;
    pan: string;
    aadhaarLastFour: string;
    password: string;
    emailVerificationToken: string;
    mobileVerificationToken: string;
    bank: {
        ifscCode: string;
        accountNumber: string;
        primaryAccountHolderName: string;
        bankName?: string;
        branchName?: string;
    };
    address: {
        addressLine1: string;
        addressLine2?: string;
        city: string;
        state: string;
        country: string;
        countryCode: string;
        postalCode: string;
        natureOfAddress?: string;
    };
    hasAcceptedTerms: boolean;
    termsAcceptedAt?: string;
}


export type { AuthContextType, User, LoginCredentials, RegisterObj };
