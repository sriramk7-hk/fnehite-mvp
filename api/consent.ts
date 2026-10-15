import axios from "@/utils/axios";
import { AxiosError } from "axios";

import type { ConsentType, ConsentStatus } from '@/enums/payment';

export type ConsentTransactionType = ConsentType;

export type ConsentHolder = {
    holderId: string;
    maskedPhone: string;
    maskedEmail: string;
    phoneDelivered: boolean;
    emailDelivered: boolean;
};

export type InitConsentResponse = {
    status: string;
    consent: {
        consentId: string;
        holders: ConsentHolder[];
        expiresInSeconds: number;
        expiresAt: string;
    };
};

export type VerifyConsentResponse = {
    status: string;
    consent: {
        status: ConsentStatus;
        allVerified: boolean;
        holdersVerified: string[];
        holdersPending: string[];
    };
};

export type ConsentStatusResponse = {
    status: string;
    consent: {
        consentId: string;
        transactionType: ConsentTransactionType;
        status: ConsentStatus;
        orderId?: string;
        requestedAt: string;
        verifiedAt?: string;
        expiresAt: string;
        holders: Array<{
            holderId: string;
            maskedPhone: string;
            maskedEmail: string;
            verifiedAt?: string;
            lockedOut: boolean;
        }>;
    };
};

export const consentKeys = {
    init: ['consent', 'init'] as const,
    verify: ['consent', 'verify'] as const,
};

export async function initTransactionConsent(payload: {
    transactionType: ConsentTransactionType;
    investorId: string;
    orderId?: string;
    uniqueBundleOrderId?: string;
    snapshot?: Record<string, any>;
    deviceId?: string;
}): Promise<InitConsentResponse> {
    try {
        const response = await axios.api.post('/consent/init', payload);
        return response.data;
    } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Failed to send consent code');
    }
}

export async function verifyTransactionConsent(payload: {
    consentId: string;
    holderId: string;
    code: string;
}): Promise<VerifyConsentResponse> {
    try {
        const response = await axios.api.post('/consent/verify', payload);
        return response.data;
    } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Failed to verify code');
    }
}

export async function getTransactionConsentStatus(consentId: string): Promise<ConsentStatusResponse> {
    try {
        const response = await axios.api.get(`/consent/${consentId}/status`);
        return response.data;
    } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Failed to fetch consent status');
    }
}

export async function attachOrderToConsent(payload: {
    consentId: string;
    orderId: string;
    uniqueBundleOrderId?: string;
}) {
    try {
        const response = await axios.api.post('/consent/attach-order', payload);
        return response.data;
    } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Failed to attach order to consent');
    }
}
