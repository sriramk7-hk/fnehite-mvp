import { useMutation } from '@tanstack/react-query';
import {
    sendOtp,
    verifyOtp,
    type SendOtpArgs,
    type SendOtpResponse,
    type VerifyOtpArgs,
    type VerifyOtpResponse,
} from '@/api/otp';

export const useSendOtpMutation = () =>
    useMutation<SendOtpResponse, Error, SendOtpArgs>({
        mutationFn: sendOtp,
    });

export const useVerifyOtpMutation = () =>
    useMutation<VerifyOtpResponse, Error, VerifyOtpArgs>({
        mutationFn: verifyOtp,
    });
