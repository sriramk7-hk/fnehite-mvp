import { useMutation } from '@tanstack/react-query';
import { postPreVerification } from '@/api/preverfication';
import { useMembersStore } from '@/stores/membersStore';

type VerifyBankArgs = {
  ifscCode: string;
  accountNumber: string;
};

export const useVerifyBank = () => {
  const currentMember = useMembersStore((s) => s.currentMember);
  const updateCurrentMember = useMembersStore((s) => s.updateCurrentMember);

  return useMutation({
    mutationFn: async ({ ifscCode, accountNumber }: VerifyBankArgs) => {
      if (!currentMember?.id) throw new Error('No member selected');

      const body = {
        investorProfileId: currentMember.id,
        name: currentMember.name,
        dob: (currentMember as any).dateOfBirth,
        ifsc: ifscCode,
        accountNumber,
        isPanVerification: false,
        isBankVerification: true,
      };

      const resp = await postPreVerification(body);
      const isVerified = resp?.isBankVerified === true;

      const banks = (currentMember.banks || []).map((b: any) =>
        b.accountNumber === accountNumber ? { ...b, isVerified } : b
      );
      updateCurrentMember({ banks });

      return { isVerified };
    },
  });
};
