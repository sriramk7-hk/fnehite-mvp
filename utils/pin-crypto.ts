import * as Crypto from 'expo-crypto';

const toHex = (bytes: Uint8Array): string =>
    Array.from(bytes)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');

export const generateSalt = async (): Promise<string> => {
    const bytes = await Crypto.getRandomBytesAsync(16);
    return toHex(bytes);
};

export const hashPin = async (pin: string, salt: string): Promise<string> =>
    Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA256,
        `${salt}:${pin}`,
    );
