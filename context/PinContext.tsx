import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';
import { AppState, AppStateStatus } from 'react-native';
import storage from '@/utils/storage';
import authConstants from '@/constants/auth';
import { generateSalt, hashPin } from '@/utils/pin-crypto';
import { useAuth } from '@/context/AuthContext';

export type PinStatus = 'unknown' | 'not-set' | 'locked' | 'unlocked';

type UnlockResult =
    | { ok: true }
    | { ok: false; attemptsLeft: number; lockedOut: boolean };

type PinContextValue = {
    status: PinStatus;
    biometricEnabled: boolean;
    attemptsLeft: number;
    unlockWithPin: (pin: string) => Promise<UnlockResult>;
    setPin: (pin: string, enableBiometric: boolean) => Promise<void>;
    setBiometricEnabled: (enabled: boolean) => Promise<void>;
    markUnlockedByBiometric: () => void;
    lock: () => void;
};

const PinContext = createContext<PinContextValue>({
    status: 'unknown',
    biometricEnabled: false,
    attemptsLeft: authConstants.PIN_ATTEMPT_LIMIT,
    unlockWithPin: async () => ({ ok: false, attemptsLeft: 0, lockedOut: true }),
    setPin: async () => { },
    setBiometricEnabled: async () => { },
    markUnlockedByBiometric: () => { },
    lock: () => { },
});

const hashKey = (userId: string) => `${authConstants.PIN_HASH_PREFIX}.${userId}.hash`;
const saltKey = (userId: string) => `${authConstants.PIN_HASH_PREFIX}.${userId}.salt`;
const bioKey = (userId: string) => `${authConstants.PIN_HASH_PREFIX}.${userId}.biometric_enabled`;
const attemptsKey = (userId: string) => `${authConstants.PIN_HASH_PREFIX}.${userId}.attempts`;

const getUserId = (user: any): string | null => {
    if (!user) return null;
    return user.id ?? user._id ?? user.userId ?? user.email ?? null;
};

export const PinProvider = ({ children }: { children: React.ReactNode }) => {
    const { user, isLoggedIn, isLoading: authLoading, logout } = useAuth();
    const userId = getUserId(user);

    const [status, setStatus] = useState<PinStatus>('unknown');
    const [biometricEnabled, setBiometricEnabledState] = useState(false);
    const [attemptsLeft, setAttemptsLeft] = useState(authConstants.PIN_ATTEMPT_LIMIT);
    const appStateRef = useRef<AppStateStatus>(AppState.currentState);
    const lastUserIdRef = useRef<string | null>(null);

    const wipePinFor = useCallback(async (id: string) => {
        await Promise.all([
            storage.secureRemoveItem(hashKey(id)),
            storage.secureRemoveItem(saltKey(id)),
            storage.secureRemoveItem(bioKey(id)),
            storage.secureRemoveItem(attemptsKey(id)),
        ]);
    }, []);

    // Reset gate state when user changes / logs out. On logout, wipe the last known user's PIN.
    useEffect(() => {
        if (authLoading) return;
        if (!isLoggedIn || !userId) {
            const prev = lastUserIdRef.current;
            if (prev) {
                void wipePinFor(prev);
                lastUserIdRef.current = null;
            }
            setStatus('unknown');
            setBiometricEnabledState(false);
            setAttemptsLeft(authConstants.PIN_ATTEMPT_LIMIT);
            return;
        }
        lastUserIdRef.current = userId;

        let cancelled = false;
        (async () => {
            const [hash, bio, attemptsRaw] = await Promise.all([
                storage.secureGetItem<string>(hashKey(userId)),
                storage.secureGetItem<string>(bioKey(userId)),
                storage.secureGetItem<string>(attemptsKey(userId)),
            ]);
            if (cancelled) return;
            const used = Number(attemptsRaw) || 0;
            setAttemptsLeft(Math.max(0, authConstants.PIN_ATTEMPT_LIMIT - used));
            setBiometricEnabledState(bio === 'true');
            setStatus(hash ? 'locked' : 'not-set');
        })();
        return () => {
            cancelled = true;
        };
    }, [authLoading, isLoggedIn, userId]);

    // AppState listener — record background time, re-lock when foregrounded after grace period.
    useEffect(() => {
        const sub = AppState.addEventListener('change', async (next) => {
            const prev = appStateRef.current;
            appStateRef.current = next;

            if (next === 'background' || next === 'inactive') {
                await storage.setItem(authConstants.LAST_BACKGROUND_AT, String(Date.now()));
                return;
            }

            if (next === 'active' && (prev === 'background' || prev === 'inactive')) {
                if (!isLoggedIn || !userId) return;
                if (status === 'not-set') return;
                const raw = await storage.getItem<string>(authConstants.LAST_BACKGROUND_AT);
                const lastBg = Number(raw) || 0;
                if (!lastBg || Date.now() - lastBg > authConstants.PIN_BACKGROUND_LOCK_MS) {
                    setStatus('locked');
                }
            }
        });
        return () => sub.remove();
    }, [isLoggedIn, userId, status]);

    const persistAttempts = useCallback(
        async (used: number) => {
            if (!userId) return;
            await storage.secureSetItem(attemptsKey(userId), String(used));
        },
        [userId],
    );

    const unlockWithPin = useCallback(
        async (pin: string): Promise<UnlockResult> => {
            if (!userId) return { ok: false, attemptsLeft: 0, lockedOut: true };
            const [storedHash, salt] = await Promise.all([
                storage.secureGetItem<string>(hashKey(userId)),
                storage.secureGetItem<string>(saltKey(userId)),
            ]);
            if (!storedHash || !salt) {
                setStatus('not-set');
                return { ok: false, attemptsLeft: 0, lockedOut: false };
            }

            const candidate = await hashPin(pin, salt);
            if (candidate === storedHash) {
                setAttemptsLeft(authConstants.PIN_ATTEMPT_LIMIT);
                await persistAttempts(0);
                setStatus('unlocked');
                return { ok: true };
            }

            const nextLeft = Math.max(0, attemptsLeft - 1);
            const used = authConstants.PIN_ATTEMPT_LIMIT - nextLeft;
            setAttemptsLeft(nextLeft);
            await persistAttempts(used);

            if (nextLeft <= 0) {
                // Force logout — the logout effect will wipe the PIN keys.
                setStatus('unknown');
                logout();
                return { ok: false, attemptsLeft: 0, lockedOut: true };
            }

            return { ok: false, attemptsLeft: nextLeft, lockedOut: false };
        },
        [userId, attemptsLeft, logout, persistAttempts],
    );

    const setPin = useCallback(
        async (pin: string, enableBiometric: boolean) => {
            if (!userId) throw new Error('No user in session');
            const salt = await generateSalt();
            const hash = await hashPin(pin, salt);
            await Promise.all([
                storage.secureSetItem(hashKey(userId), hash),
                storage.secureSetItem(saltKey(userId), salt),
                storage.secureSetItem(bioKey(userId), enableBiometric ? 'true' : 'false'),
                storage.secureSetItem(attemptsKey(userId), '0'),
            ]);
            setBiometricEnabledState(enableBiometric);
            setAttemptsLeft(authConstants.PIN_ATTEMPT_LIMIT);
            setStatus('unlocked');
        },
        [userId],
    );

    const setBiometricEnabled = useCallback(
        async (enabled: boolean) => {
            if (!userId) return;
            await storage.secureSetItem(bioKey(userId), enabled ? 'true' : 'false');
            setBiometricEnabledState(enabled);
        },
        [userId],
    );

    const markUnlockedByBiometric = useCallback(() => {
        setAttemptsLeft(authConstants.PIN_ATTEMPT_LIMIT);
        if (userId) persistAttempts(0);
        setStatus('unlocked');
    }, [userId, persistAttempts]);

    const lock = useCallback(() => setStatus('locked'), []);

    return (
        <PinContext.Provider
            value={{
                status,
                biometricEnabled,
                attemptsLeft,
                unlockWithPin,
                setPin,
                setBiometricEnabled,
                markUnlockedByBiometric,
                lock,
            }}
        >
            {children}
        </PinContext.Provider>
    );
};

export const usePin = () => useContext(PinContext);
