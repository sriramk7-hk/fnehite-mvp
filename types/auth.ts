import { Gender } from "@/components/gender-toggle";

type User = { id: string; } | null;
type LoginCredentials = { userId: string; password: string };

type AuthContextType = {
  user: any;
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
}


export type { AuthContextType, User, LoginCredentials, RegisterObj };