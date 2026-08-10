import type { GenderPillValue } from '@/components/auth/registration/gender-pill-group';

export type GuardianCandidate = {
    investorProfileId: string;
    name: string;
    userType?: string;
    pan?: string;
    dateOfBirth?: string;
};

export type AddMemberFormValues = {
    firstName: string;
    lastName: string;
    email: string;
    mobileNumber: string;
    birthday: string;
    gender: GenderPillValue | 'transgender';
    pan: string;
    aadhaarLastFour: string;
    emailVerificationToken: string;
    mobileVerificationToken: string;
    recordOnly?: boolean;
    guardianInvestorProfileId?: string;
    guardianDisplayName?: string;
    employmentStatus: string;
    occupation: string;
    wealthSource: string;
    annualIncome: string;
    politicallyExposed: string;
    nominee: {
        name: string;
        relationship: string;
        dateOfBirth: string;
        pan: string;
        guardianName: string;
        guardianPan: string;
    };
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
};
