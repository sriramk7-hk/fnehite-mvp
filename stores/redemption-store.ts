import { create } from 'zustand';

export type RedemptionOrder = {
  id?: string;
  fundName?: string;
  isin?: string;
  amount?: number;
  orderId?: string;
  currentValue?: number;
  currentNav?: number;
  bankAccountId?: string;
  bankName?: string;
  accountNumber?: string;
};

export type RedemptionState = {
  order: RedemptionOrder | null;
  setOrder: (order: RedemptionOrder | null) => void;
  clearOrder: () => void;
};

export const useRedemptionStore = create<RedemptionState>((set) => ({
  order: null,
  setOrder: (order) => set({ order }),
  clearOrder: () => set({ order: null }),
}));
