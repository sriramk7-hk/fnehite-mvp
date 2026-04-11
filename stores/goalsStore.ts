import { create } from 'zustand';

export interface DraftGoalData {
    category: string;
    goalName: string;
    targetAmount: string;
    targetDate: string; // ISO string for persistence
    orderIds: string[];
}

type GoalsState = {
    draftGoal: DraftGoalData | null;
    isFromGoalFlow: boolean;
    linkingOrderId: string | null;
    
    setDraftGoal: (data: DraftGoalData | null) => void;
    setIsFromGoalFlow: (val: boolean) => void;
    setLinkingOrderId: (id: string | null) => void;
    clear: () => void;
};

export const useGoalsStore = create<GoalsState>((set) => ({
    draftGoal: null,
    isFromGoalFlow: false,
    linkingOrderId: null,

    setDraftGoal: (data) => set({ draftGoal: data }),
    setIsFromGoalFlow: (val) => set({ isFromGoalFlow: val }),
    setLinkingOrderId: (id) => set({ linkingOrderId: id }),

    clear: () => set({ 
        draftGoal: null, 
        isFromGoalFlow: false, 
        linkingOrderId: null 
    }),
}));
