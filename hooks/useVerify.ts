import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postPreVerification } from '@/api/preverfication';
import { useMembersStore } from '@/stores/membersStore';
import { investorKeys } from '@/api/investors';
import { memberKeys } from '@/api/member';

export type UseVerifyArgs = {
  verifyPan?: boolean;
  bank?: { ifscCode: string; accountNumber: string };
};

export type UseVerifyResult = {
  isPanVerified?: boolean;
  isBankVerified?: boolean;
};

export const useVerify = () => {
  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);
  const queryClient = useQueryClient();

  return useMutation<UseVerifyResult, Error, UseVerifyArgs>({
    mutationFn: async ({ verifyPan, bank }) => {
      if (!currentMember?.id) throw new Error('No member selected');
      if (!verifyPan && !bank) return {};

      const body: Record<string, any> = {
        investorProfileId: currentMember.id,
        name: currentMember.name,
        dob: (currentMember as any).dateOfBirth,
        isPanVerification: !!verifyPan,
        isBankVerification: !!bank,
      };
      if (verifyPan) body.pan = currentMember.pan;
      if (bank) {
        body.ifsc = bank.ifscCode;
        body.accountNumber = bank.accountNumber;
      }

      const resp = await postPreVerification(body);

      const patch: any = {};
      if (verifyPan && typeof resp?.isPanVerified !== 'undefined') {
        patch.isPanVerified = resp.isPanVerified;
      }
      if (bank && typeof resp?.isBankVerified !== 'undefined') {
        patch.banks = (currentMember.banks || []).map((b: any) =>
          b.accountNumber === bank.accountNumber ? { ...b, isVerified: resp.isBankVerified } : b
        );
      }
      if (Object.keys(patch).length) updateCurrentMember(patch);

      queryClient.invalidateQueries({ queryKey: investorKeys.investorCompletionStatus() });
      queryClient.invalidateQueries({ queryKey: memberKeys.all });

      return {
        isPanVerified: resp?.isPanVerified,
        isBankVerified: resp?.isBankVerified,
      };
    },
  });
};

export default useVerify;
