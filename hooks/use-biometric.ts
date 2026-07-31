import { useCallback, useEffect, useState } from 'react';
import * as LocalAuthentication from 'expo-local-authentication';

export type BiometricKind = 'face' | 'fingerprint' | 'iris' | 'none';

const pickKind = (types: LocalAuthentication.AuthenticationType[]): BiometricKind => {
    if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) return 'face';
    if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) return 'fingerprint';
    if (types.includes(LocalAuthentication.AuthenticationType.IRIS)) return 'iris';
    return 'none';
};

export const useBiometric = () => {
    const [available, setAvailable] = useState(false);
    const [kind, setKind] = useState<BiometricKind>('none');
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const [hasHardware, isEnrolled, types] = await Promise.all([
                    LocalAuthentication.hasHardwareAsync(),
                    LocalAuthentication.isEnrolledAsync(),
                    LocalAuthentication.supportedAuthenticationTypesAsync(),
                ]);
                if (cancelled) return;
                setAvailable(hasHardware && isEnrolled);
                setKind(pickKind(types));
            } finally {
                if (!cancelled) setReady(true);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    const authenticate = useCallback(
        async (reason: string): Promise<boolean> => {
            if (!available) return false;
            const res = await LocalAuthentication.authenticateAsync({
                promptMessage: reason,
                cancelLabel: 'Use PIN',
                disableDeviceFallback: true,
            });
            return res.success;
        },
        [available],
    );

    return { available, kind, ready, authenticate };
};

export default useBiometric;
