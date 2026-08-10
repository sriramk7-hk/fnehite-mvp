import { useMembersStore } from '@/stores';
import type { Member } from '@/data/members';

/**
 * When the currently-selected member is a record-only minor, returns the guardian
 * Member (looked up in the household list). Otherwise returns null.
 *
 * Guardian data (banks, mandates, address, verification flags) is already loaded
 * as part of /get/investors — no extra fetch needed.
 */
export function useGuardianOfCurrentMember(): Member | null {
    const currentMember = useMembersStore((s) => s.currentMember);
    const membersList = useMembersStore((s) => s.membersList);

    if (!currentMember?.recordOnly || !currentMember.guardianInvestorProfileId) return null;
    return membersList.find((m) => m.id === currentMember.guardianInvestorProfileId) ?? null;
}
