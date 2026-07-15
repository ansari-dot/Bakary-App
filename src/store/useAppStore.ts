import { create } from 'zustand';

interface UserProfile {
  name: string;
  email: string;
  avatarUrl?: string;
}

interface AppState {
  theme: 'light' | 'dark' | 'system';
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  cartCount: number;
  toastMessage: string | null;
  savedItems: string[]; // wishlist product titles
  
  // Actions
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setUser: (user: UserProfile | null) => void;
  setAuthenticated: (status: boolean) => void;
  setLoading: (status: boolean) => void;
  logout: () => void;
  addToCart: (qty?: number) => void;
  setToastMessage: (msg: string | null) => void;
  clearCart: () => void;
  setCartCount: (count: number) => void;
  toggleSaveItem: (title: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: 'system',
  user: null,
  isAuthenticated: false,
  isLoading: false,
  cartCount: 4, // Preloaded items count
  toastMessage: null,
  savedItems: ['Strawberry Dream Cake'], // Preload one saved item to showcase wishlist in profile

  setTheme: (theme) => set({ theme }),
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  setLoading: (isLoading) => set({ isLoading }),
  logout: () => set({ user: null, isAuthenticated: false }),
  addToCart: (qty = 1) => set((state) => ({
    cartCount: state.cartCount + qty,
    toastMessage: qty > 1 ? `Added ${qty} items to cart! 🍰` : 'Added item to cart! 🍰',
  })),
  setToastMessage: (toastMessage) => set({ toastMessage }),
  clearCart: () => set({ cartCount: 0 }),
  setCartCount: (cartCount) => set({ cartCount }),
  toggleSaveItem: (title) => set((state) => {
    const exists = state.savedItems.includes(title);
    const updated = exists 
      ? state.savedItems.filter(item => item !== title)
      : [...state.savedItems, title];
    
    return {
      savedItems: updated,
      toastMessage: exists ? 'Removed from Wishlist 💔' : 'Added to Wishlist! 💖'
    };
  }),
}));
