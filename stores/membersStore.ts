import { create } from 'zustand';
import { Member } from '@/data/members';
import { setInvestorProfileId, removeInvestorProfileId } from '@/utils/axios';
import storage from '@/utils/storage';

const MEMBERS_LIST_KEY = 'finhite_members_list';

type MembersState = {
  currentMember: Member | null;
  membersList: Member[];
  setCurrentMember: (m: Member | null) => void;
  updateCurrentMember: (patch: Partial<Member>) => void;
  updateMemberInList: (id: string, patch: Partial<Member>) => void;
  getLocalMembersList: () => Promise<Member[]>;
  setMembersList: (list: Member[]) => void;
  clear: () => void;
};

// Use the generic on create directly for better type safety
export const useMembersStore = create<MembersState>((set, get) => ({
  currentMember: null,
  membersList: [],

  getLocalMembersList: async () => {
    const stored = await storage.getItem<Member[]>(MEMBERS_LIST_KEY);
    const membersList = stored ?? [];
    set({ membersList });
    return membersList;
  },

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

  updateMemberInList: (id, patch) => {
    const state = get();
    const nextList = state.membersList.map((m) => (m.id === id ? { ...m, ...patch } : m));
    const nextCurrent =
      state.currentMember?.id === id
        ? { ...state.currentMember, ...patch }
        : state.currentMember;
    storage.setItem(MEMBERS_LIST_KEY, nextList);
    set({ membersList: nextList, currentMember: nextCurrent });
  },

  setMembersList: (list) => {
    storage.setItem(MEMBERS_LIST_KEY, list);
    set({ membersList: list });
  },

  clear: () => {
    removeInvestorProfileId();
    storage.removeItem(MEMBERS_LIST_KEY);
    set({ currentMember: null, membersList: [] });
  },
}));