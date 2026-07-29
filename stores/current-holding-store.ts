import { create } from 'zustand';
import type { FundWithMeta } from '@/utils/portfolio-allocation';

type CurrentHoldingStore = {
    holding: FundWithMeta | null;
    setHolding: (h: FundWithMeta | null) => void;
    clearHolding: () => void;
};

export const useCurrentHoldingStore = create<CurrentHoldingStore>((set) => ({
    holding: null,
    setHolding: (h) => set({ holding: h }),
    clearHolding: () => set({ holding: null }),
}));
