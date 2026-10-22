import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fundKeys, getIndividualFunds } from '@/api/fund';
import { useFundStore } from '@/stores/funds-store';
import { useMessage } from '@/context/MessageContext';
import { ORDER_TYPE } from '@/constants/fund';
import type { Fund } from '@/types/fund';
import { hasInvestmentLimits, validateInvestmentAmount } from '@/utils/investment-amount';

/** Holding entry points carry only identity data; hydrate their limits from the existing fund query. */
export function useInvestmentAmountValidation(amountStr: string, type: string, frequency?: string) {
    const fund = useFundStore((state) => state.currentFund);
    const { showMessage } = useMessage();
    const reportedError = useRef<string | null>(null);
    const selectThreshold = (value: Fund | null | undefined) => type === ORDER_TYPE.SIP
        ? value?.sip?.find((entry) => entry.frequency === frequency)
        : value?.lumpsum;
    const needsLimits = !hasInvestmentLimits(selectThreshold(fund));
    const query = useQuery<{ funds: Fund[] }>({
        queryKey: fundKeys.individual,
        queryFn: getIndividualFunds,
        enabled: !!fund?.isin && needsLimits,
    });
    const fetchedFund = query.data?.funds.find((entry) => entry.isin === fund?.isin);

    useEffect(() => {
        if (needsLimits && fetchedFund && useFundStore.getState().currentFund?.isin === fetchedFund.isin) {
            const current = useFundStore.getState().currentFund;
            if (current?.lumpsum !== fetchedFund.lumpsum || current?.sip !== fetchedFund.sip) {
                useFundStore.getState().updateCurrentFund(fetchedFund);
            }
        }
    }, [needsLimits, fetchedFund]);

    useEffect(() => {
        if (needsLimits && query.isError) {
            const errorKey = `${fund?.isin}:${query.errorUpdatedAt}`;
            if (reportedError.current === errorKey) return;
            reportedError.current = errorKey;
            showMessage({ message: query.error?.message || 'Failed to load fund limits', type: 'error' });
        }
    }, [needsLimits, query.isError, query.error, query.errorUpdatedAt, fund?.isin, showMessage]);

    if (needsLimits && query.isFetching) {
        return { isValid: false, error: null, hint: 'Loading investment limits…' };
    }
    if (!fund?.isin) {
        return { isValid: false, error: 'Select a fund to invest', hint: null };
    }
    if (needsLimits && query.isError) {
        return { isValid: false, error: 'Unable to load investment limits. Please try again.', hint: null };
    }
    return validateInvestmentAmount(amountStr, selectThreshold(fund));
}
