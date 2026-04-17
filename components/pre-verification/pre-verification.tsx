
import { postPreVerification } from "@/api/preverfication";
import { useMembersStore } from "@/stores";
import TouchableOpacityLink from "@/components/ui/touchableopacitylink";
import SuccessModal from "../ui/success-modal";
import { useState, useEffect, useRef } from "react";

export function PreVerification({
    isPanVerified = false,
    isBankVerified = false,
    bankAccounts = [],
    unverifiedBank = {}
}: {
    isPanVerified?: boolean;
    isBankVerified?: boolean;
    bankAccounts?: any,
    unverifiedBank?: any
}) {

    const updateCurrentMember = useMembersStore((state) => state.updateCurrentMember);
    let currentMember = useMembersStore((state) => state.currentMember);

    const [showSuccess, setShowSuccess] = useState(false);
    const [loading, setLoading] = useState(false)
    const hasFetched = useRef(false);

    useEffect(() => {
        if (!hasFetched.current) {
            hasFetched.current = true;
            handleVerification();
        }
    }, []);

    const handleVerification = async () => {
        setLoading(true)
        // Prepare API body
        const body: any = {
            investorProfileId: currentMember?.id,
            name: currentMember?.name,
            dob: currentMember?.dateOfBirth,
        };

        // Decide what to send
        if (!isPanVerified && !isBankVerified && unverifiedBank) {
            // Send both PAN and bank
            body.pan = currentMember?.pan;
            body.ifsc = unverifiedBank.ifscCode;
            body.accountNumber = unverifiedBank.accountNumber;
            body.isPanVerification = true;
            body.isBankVerification = true;
        } else if (!isPanVerified && isBankVerified) {
            // Send only PAN
            body.pan = currentMember?.pan;
            body.isPanVerification = true;
            body.isBankVerification = false;
        } else if (isPanVerified && !isBankVerified && unverifiedBank) {
            // Send only bank
            body.ifsc = unverifiedBank.ifscCode;
            body.accountNumber = unverifiedBank.accountNumber;
            body.isPanVerification = false;
            body.isBankVerification = true;
        } else {
            // Nothing to verify
            return;
        }

        try {
            console.log("Pre-verification request body:", body);
            const resp = await postPreVerification(body);

            console.log("Pre-verification response:", resp);
            // Update store based on response
            let patch: any = {};
            if (body.isPanVerification && typeof resp.isPanVerified !== 'undefined') {
                patch.isPanVerified = resp.isPanVerified;
            }
            if (body.isBankVerification && typeof resp.isBankVerified !== 'undefined' && unverifiedBank) {
                patch.banks = bankAccounts.map((bank: any) =>
                    bank.accountNumber === unverifiedBank.accountNumber
                        ? { ...bank, isVerified: resp.isBankVerified }
                        : bank
                );
            }
            updateCurrentMember(patch);
            setShowSuccess(true);
            setLoading(false)
            return 1;
        } catch (e) {
            setShowSuccess(false);
            setLoading(false)
            return 0;
            // handle error, show message
        }
    };

    // Decide button text
    let buttonText = "";
    if (!isPanVerified && !isBankVerified && unverifiedBank) {
        buttonText = "Verify PAN & Bank Account";
    } else if (!isPanVerified && isBankVerified) {
        buttonText = "Verify PAN";
    } else if (isPanVerified && !isBankVerified && unverifiedBank) {
        buttonText = "Verify Bank Account";
    } else {
        buttonText = "All Verified";
    }

    return (
        <>
            <TouchableOpacityLink text={buttonText} onPress={handleVerification} />
            <SuccessModal loading={loading} durationSeconds={4} visible={showSuccess} message="Verification Successful!" />
        </>
    );
}