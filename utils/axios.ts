import axios, { AxiosInstance, AxiosRequestConfig, AxiosError, AxiosResponse } from 'axios';
import authConstants from '@/constants/auth';
import authAPI from '@/api/auth'
import storage from "@/utils/storage";
import { useMembersStore } from '@/stores/membersStore';

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
    _retry?: boolean;
}

interface FailedRequestPromise {
    resolve: (value: string | PromiseLike<string>) => void;
    reject: (reason?: any) => void;
}

let isRefreshing: boolean = false;
let failedQueue: FailedRequestPromise[] = [];
let hasActiveSession: boolean = false;

export function setHasActiveSession(active: boolean) {
    hasActiveSession = active;
}

const processQueue = (error: AxiosError | null, token: string | null = null): void => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token as string);
        }
    });
    failedQueue = [];
};

const api: AxiosInstance = axios.create({
    baseURL: authConstants.BASE_URL + authConstants.API_VI,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

function setAuthHeader(token: string) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

async function setAccessToken(token: string) {
    setAuthHeader(token);
    await storage.secureSetItem(authConstants.AUTH_TOKEN, token);
}

const INVESTOR_PROFILE_ID = "investorprofileid"

export function setInvestorProfileId(id: string) {
    api.defaults.headers.common[INVESTOR_PROFILE_ID] = id;
}

export function removeInvestorProfileId() {
    delete api.defaults.headers.common[INVESTOR_PROFILE_ID];
}

export async function setAuthToken(token: string, refresh_token: string) {
    await setAccessToken(token)
    await storage.secureSetItem(authConstants.REFRESH_TOKEN, refresh_token);
}

export async function removeAuthToken() {
    api.defaults.headers.common['Authorization'] = '';
    await storage.secureRemoveItem(authConstants.AUTH_TOKEN);
    await storage.secureRemoveItem(authConstants.REFRESH_TOKEN);
}


const refreshTokenCall = async () => {
    const REFERSH_TOKEN = await storage.secureGetItem<string>(authConstants.REFRESH_TOKEN);
    try {
        if (!REFERSH_TOKEN) {
            throw new Error('Session expired');
        }
        const response: AxiosResponse<{ token: string }> = await api.post('/refresh/token', {
            refersh_token: REFERSH_TOKEN
        });
        const newAccessToken: string = response.data?.token;
        await setAccessToken(newAccessToken);
        return newAccessToken;
    } catch (error) {
        if (REFERSH_TOKEN) {
            console.error('Refresh token failed. User must re-login.', error);
        }
        if (hasActiveSession) {
            hasActiveSession = false;
            await authAPI.logout();
        } else {
            await removeAuthToken();
        }
        throw error;
    }
};


api.interceptors.response.use(
    (response: AxiosResponse) => response,

    async (error: AxiosError) => {
        const originalRequest = error.config as CustomAxiosRequestConfig;
        const isRefreshUrl = originalRequest.url && originalRequest.url.includes('/refresh/token');

        if (error.response?.status === 401 && !originalRequest._retry && !isRefreshUrl) {
            originalRequest._retry = true;

            if (isRefreshing) {
                return new Promise<string>(function (resolve, reject) {
                    failedQueue.push({ resolve, reject });
                })
                    .then(token => {
                        (originalRequest.headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
                        return api(originalRequest);
                    })
                    .catch(err => {
                        return Promise.reject(err);
                    });
            }

            isRefreshing = true;

            return new Promise<AxiosResponse>((resolve, reject) => {
                refreshTokenCall()
                    .then(newAccessToken => {
                        processQueue(null, newAccessToken);

                        (originalRequest.headers as Record<string, string>)['Authorization'] = `Bearer ${newAccessToken}`;
                        resolve(api(originalRequest));
                    })
                    .catch(err => {
                        processQueue(err as AxiosError, null);
                        reject(err);
                    })
                    .finally(() => {
                        isRefreshing = false;
                    });
            });
        }

        return Promise.reject(error);
    }
);

api.interceptors.request.use(
    (config) => {
        const currentMember = useMembersStore.getState().currentMember;
        if (currentMember?.id) {
            config.headers[INVESTOR_PROFILE_ID] = currentMember.id;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

console.log("API", api.getUri())

export { setAuthHeader };

export default { api, setAuthToken, setAuthHeader, removeAuthToken, setInvestorProfileId, removeInvestorProfileId, setHasActiveSession };