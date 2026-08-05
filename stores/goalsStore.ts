import { create } from 'zustand';

export interface DraftGoalData {
    category: string;
    goalName: string;
    targetAmount: string;
    targetYear: string;
    existingSavings: string;
    expectedInflation: string;
    expectedReturn: string;
}

type GoalsState = {
    draftGoal: DraftGoalData | null;
    preselectedGoalIdForInvestment: string | null;

    setDraftGoal: (data: DraftGoalData | null) => void;
    setPreselectedGoalIdForInvestment: (id: string | null) => void;
    // Only nulls the create-goal draft. Use when the draft is done but the
    // preselected goal id must survive (e.g., handing off to the invest flow).
    clearDraft: () => void;
    // Full reset — nulls both fields. Use at app-wide cleanup only.
    clear: () => void;
};

export const useGoalsStore = create<GoalsState>((set) => ({
    draftGoal: null,
    preselectedGoalIdForInvestment: null,

    setDraftGoal: (data) => set({ draftGoal: data }),
    setPreselectedGoalIdForInvestment: (id) => set({ preselectedGoalIdForInvestment: id }),

    clearDraft: () => set({ draftGoal: null }),

    clear: () => set({
        draftGoal: null,
        preselectedGoalIdForInvestment: null,
    }),
}));
