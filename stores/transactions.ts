import { create } from 'zustand';

type TransactionsState = {
  currentTransaction: any;
  transactionsList: any;
  setCurrentTransaction: (m: any | null) => void;
  updateCurrentTransaction: (patch: Partial<any>) => void;
  setTransactionsList: (list: any[]) => void;
  clear: () => void;
};

export const useTransactionsStore = create<TransactionsState>((set: any) => ({
  currentTransaction: null,
  transactionsList: [],
  
  setCurrentTransaction: (m: any) => set({ currentTransaction: m }),

  updateCurrentTransaction: (patch: any) =>
    set((state: any) => ({
      // Only update if currentTransaction actually exists to prevent crashes
      currentTransaction: state.currentTransaction 
        ? { ...state.currentTransaction, ...patch } 
        : null,
    })),

  setTransactionsList: (list: any) => set({ transactionsList: list }),

  clear: () => set({ currentTransaction: null, transactionsList: [] }),
}));