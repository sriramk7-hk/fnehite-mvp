import { useCallback, useState } from 'react';

type UseAmountInput = {
    amountStr: string;
    amount: number;
    handleKey: (key: string) => void;
    handleAddDelta: (delta: number) => void;
    setAmountStr: (next: string) => void;
    reset: () => void;
};

const BACKSPACE_KEY = '⌫';
const DECIMAL_KEY = '.';
const MAX_DECIMAL_DIGITS = 2;

export function useAmountInput(initial: string = ''): UseAmountInput {
    const [amountStr, setAmountStr] = useState<string>(initial);

    const handleKey = useCallback((key: string) => {
        if (key === BACKSPACE_KEY) {
            setAmountStr((prev) => prev.slice(0, -1));
            return;
        }
        if (key === DECIMAL_KEY) {
            setAmountStr((prev) => (prev.includes(DECIMAL_KEY) ? prev : (prev || '0') + DECIMAL_KEY));
            return;
        }
        setAmountStr((prev) => {
            const next = prev + key;
            const parts = next.split(DECIMAL_KEY);
            if (parts[1]?.length > MAX_DECIMAL_DIGITS) return prev;
            return next;
        });
    }, []);

    const handleAddDelta = useCallback((delta: number) => {
        setAmountStr((prev) => {
            const next = (parseFloat(prev) || 0) + delta;
            return String(next);
        });
    }, []);

    const reset = useCallback(() => setAmountStr(''), []);

    const amount = parseFloat(amountStr) || 0;

    return { amountStr, amount, handleKey, handleAddDelta, setAmountStr, reset };
}
