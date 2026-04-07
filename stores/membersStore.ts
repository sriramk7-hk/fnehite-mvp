import { create } from 'zustand';
import { Member } from '@/data/members';
import { setInvestorProfileId, removeInvestorProfileId } from '@/utils/axios';

type MembersState = {
  currentMember: Member | null;
  membersList: Member[];
  setCurrentMember: (m: Member | null) => void;
  updateCurrentMember: (patch: Partial<Member>) => void;
  setMembersList: (list: Member[]) => void;
  clear: () => void;
};

// Use the generic on create directly for better type safety
export const useMembersStore = create<MembersState>((set) => ({
  currentMember: null,
  membersList: [],
  
  setCurrentMember: (m) => {
    if (m?.id) {
      setInvestorProfileId(m.id);
    } else {
      removeInvestorProfileId();
    }
    set({ currentMember: m });
  },

  updateCurrentMember: (patch) =>
    set((state) => ({
      // Only update if currentMember actually exists to prevent crashes
      currentMember: state.currentMember 
        ? { ...state.currentMember, ...patch } 
        : null,
    })),

  setMembersList: (list) => set({ membersList: list }),

  clear: () => {
    removeInvestorProfileId();
    set({ currentMember: null, membersList: [] });
  },
}));