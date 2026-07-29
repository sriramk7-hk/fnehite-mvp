import axios from '@/utils/axios';
import { AxiosError } from 'axios';

export type OtpTarget = 'email' | 'phone';

export type SendOtpArgs = {
    target: OtpTarget;
    value: string;
    isd?: string;
};

export type SendOtpResponse = {
    success: boolean;
    expiresInSeconds: number;
    cooldownSeconds: number;
};

export type VerifyOtpArgs = {
    target: OtpTarget;
    value: string;
    isd?: string;
    code: string;
};

export type VerifyOtpResponse = {
    verified: boolean;
    verificationToken: string;
};

export const sendOtp = async (args: SendOtpArgs): Promise<SendOtpResponse> => {
    try {
        const response = await axios.api.post('/otp/send', args);
        return response.data;
    } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Failed to send OTP');
    }
};

export const verifyOtp = async (args: VerifyOtpArgs): Promise<VerifyOtpResponse> => {
    try {
        const response = await axios.api.post('/otp/verify', args);
        return response.data;
    } catch (error: AxiosError | any) {
        throw new Error(error.response?.data?.message || 'Failed to verify OTP');
    }
};
