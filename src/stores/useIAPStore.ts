import { create } from 'zustand';

interface IAPState {
  isPro: boolean;
  products: Array<{
    id: string;
    title: string;
    description: string;
    price: string;
    type: 'consumable' | 'non-consumable' | 'subscription';
  }>;
  isLoading: boolean;
  error: string | null;

  initIAP: () => Promise<void>;
  purchaseProduct: (productId: string) => Promise<void>;
  restorePurchases: () => Promise<void>;
  setProStatus: (isPro: boolean) => void;
}

export const useIAPStore = create<IAPState>((set, get) => ({
  isPro: false,
  products: [
    {
      id: 'pro_lifetime',
      title: 'Pro - Lifetime',
      description: 'Unlock all features forever',
      price: '$9.99',
      type: 'non-consumable',
    },
    {
      id: 'pro_monthly',
      title: 'Pro - Monthly',
      description: 'Monthly subscription',
      price: '$2.99/mo',
      type: 'subscription',
    },
  ],
  isLoading: false,
  error: null,

  initIAP: async () => {
    set({ isLoading: true, error: null });
    try {
      // Initialize IAP - in production, use react-native-iap
      await new Promise(resolve => setTimeout(resolve, 500));
      set({ isLoading: false });
    } catch (error) {
      set({ error: 'Failed to initialize IAP', isLoading: false });
    }
  },

  purchaseProduct: async productId => {
    set({ isLoading: true, error: null });
    try {
      // Simulate purchase
      await new Promise(resolve => setTimeout(resolve, 1000));
      set({ isPro: true, isLoading: false });
    } catch (error) {
      set({ error: 'Purchase failed', isLoading: false });
    }
  },

  restorePurchases: async () => {
    set({ isLoading: true, error: null });
    try {
      // Simulate restore
      await new Promise(resolve => setTimeout(resolve, 500));
      set({ isLoading: false });
    } catch (error) {
      set({ error: 'Restore failed', isLoading: false });
    }
  },

  setProStatus: isPro => set({ isPro }),
}));
