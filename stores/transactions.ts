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



type HoldingsState = {
  currentHolding: any;
  holdingsList: any;
  setCurrentHolding: (m: any | null) => void;
  updateCurrentHolding: (patch: Partial<any>) => void;
  setHoldingsList: (list: any[]) => void;
  clear: () => void;
};

export const useHoldingsStore = create<HoldingsState>((set: any) => ({
  currentHolding: null,
  holdingsList: [],
  
  setCurrentHolding: (m: any) => set({ currentHolding: m }),

  updateCurrentHolding: (patch: any) =>
    set((state: any) => ({
      // Only update if currentHolding actually exists to prevent crashes
      currentHolding: state.currentHolding 
        ? { ...state.currentHolding, ...patch } 
        : null,
    })),

  setHoldingsList: (list: any) => set({ holdingsList: list }),

  clear: () => set({ currentHolding: null, holdingsList: [] }),
}));