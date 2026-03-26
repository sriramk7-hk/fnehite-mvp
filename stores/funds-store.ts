
import { create } from 'zustand';
import { Order } from '@/data/funds';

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


type OrdersState = {
  currentOrders: any,
  setCurrentOrders: (m: any) => void;
  updateCurrentOrders: (patch: any) => void;
  clear: () => void;
}

export const useOrdersStore = create<OrdersState>((set) => ({
  currentOrders: null,
  
  setCurrentOrders: (m) => set({ currentOrders: m }),
  updateCurrentOrders: (patch) =>
    set((state) => ({
      currentOrders: state.currentOrders 
        ? { ...state.currentOrders, ...patch } 
        : null,
    })),
  clear: () => set({ currentOrders: null }),
}));

type SIPOrderState = {
  currentOrders: any,
  setCurrentOrders: (m: any) => void;
  updateCurrentOrders: (patch: any) => void;
  clear: () => void;
}

export const useSIPOrdersStore = create<SIPOrderState>((set) => ({
  currentOrders: null,
  
  setCurrentOrders: (m) => set({ currentOrders: m }),
  updateCurrentOrders: (patch) =>
    set((state) => ({
      currentOrders: state.currentOrders 
        ? { ...state.currentOrders, ...patch } 
        : null,
    })),
  clear: () => set({ currentOrders: null }),
}));

type PendingOrderState = {
  currentOrders: any,
  setCurrentOrders: (m: any) => void;
  updateCurrentOrders: (patch: any) => void;
  clear: () => void;
}

export const usePendingOrdersStore = create<PendingOrderState>((set) => ({
  currentOrders: null,
  
  setCurrentOrders: (m) => set({ currentOrders: m }),
  updateCurrentOrders: (patch) =>
    set((state) => ({
      currentOrders: state.currentOrders 
        ? { ...state.currentOrders, ...patch } 
        : null,
    })),
  clear: () => set({ currentOrders: null }),
}));