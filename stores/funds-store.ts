
import { create } from 'zustand';

type FundState = {
  currentFund: any;
  setCurrentFund: (m: any | null) => void;
  updateCurrentFund: (patch: any) => void;
  clear: () => void;
};

// Use the generic on create directly for better type safety
export const useFundStore = create<FundState>((set) => ({
  currentFund: null,
  
  setCurrentFund: (m) => set({ currentFund: m }),
  updateCurrentFund: (patch) =>
    set((state) => ({
      currentFund: state.currentFund 
        ? { ...state.currentFund, ...patch } 
        : null,
    })),

  clear: () => set({ currentFund: null }),
}));