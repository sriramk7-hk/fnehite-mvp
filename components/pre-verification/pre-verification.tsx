import { useEffect, useRef, useState } from 'react';
import TouchableOpacityLink from '@/components/ui/touchableopacitylink';
import SuccessModal from '../ui/success-modal';
import { useVerify } from '@/hooks/useVerify';

type Props = {
    isPanVerified?: boolean;
    isBankVerified?: boolean;
    bankAccounts?: any;
    unverifiedBank?: any;
};

export function PreVerification({
    isPanVerified = false,
    isBankVerified = false,
    bankAccounts = [],
    unverifiedBank = {},
}: Props) {
    const [showSuccess, setShowSuccess] = useState(false);
    const verifyMutation = useVerify();
    const hasFetched = useRef(false);

    const hasBank = !!unverifiedBank && !!unverifiedBank.accountNumber;
    const needsPan = !isPanVerified;
    const needsBank = !isBankVerified && hasBank;

    const runVerification = async () => {
        if (!needsPan && !needsBank) return;
        try {
            await verifyMutation.mutateAsync({
                verifyPan: needsPan,
                bank: needsBank ? { ifscCode: unverifiedBank.ifscCode, accountNumber: unverifiedBank.accountNumber } : undefined,
            });
            setShowSuccess(true);
        } catch {
            setShowSuccess(false);
        }
    };

    useEffect(() => {
        if (!hasFetched.current) {
            hasFetched.current = true;
            runVerification();
        }
    }, []);

    let buttonText = 'All Verified';
    if (needsPan && needsBank) buttonText = 'Verify PAN & Bank Account';
    else if (needsPan && !needsBank) buttonText = 'Verify PAN';
    else if (!needsPan && needsBank) buttonText = 'Verify Bank Account';

    return (
        <>
            <TouchableOpacityLink text={buttonText} onPress={runVerification} />
            <SuccessModal loading={verifyMutation.isPending} durationSeconds={4} visible={showSuccess} message="Verification Successful!" />
        </>
    );
}
