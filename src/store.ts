import { create } from 'zustand';
import { MenuItem, Restaurant, CartItem, Order } from './types';

interface AppState {
  // Restaurant Context
  restaurant: Restaurant | null;
  setRestaurant: (restaurant: Restaurant) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (cartId: string) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  clearCart: () => void;
  
  // UI State
  isCartOpen: boolean;
  setCartOpen: (isOpen: boolean) => void;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  vegOnly: boolean;
  setVegOnly: (vegOnly: boolean) => void;

  // Gamification
  isGameCenterOpen: boolean;
  setGameCenterOpen: (isOpen: boolean) => void;
  activeGame: string | null;
  setActiveGame: (gameId: string | null) => void;
  isSnakeGameOpen: boolean;
  setSnakeGameOpen: (isOpen: boolean) => void;
  discount: number; // Percentage like 10, 20
  setDiscount: (discount: number) => void;
  promoCode: string | null;
  setPromoCode: (code: string | null) => void;

  // AI Recommendations
  isAIRecommendationOpen: boolean;
  setAIRecommendationOpen: (isOpen: boolean) => void;
  aiRecommendations: { id: string, reason: string }[];
  setAIRecommendations: (recs: { id: string, reason: string }[]) => void;

  // Order History
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  isOrderHistoryOpen: boolean;
  setOrderHistoryOpen: (isOpen: boolean) => void;
  // Table info
  tableNumber: string | null;
  setTableNumber: (tableNumber: string | null) => void;
}

export const useStore = create<AppState>((set) => ({
  restaurant: null,
  setRestaurant: (restaurant) => set({ restaurant }),
  
  cart: [],
  addToCart: (item) => set((state) => {
    // Basic grouping (would need deeper equality check for variants/addons in production)
    const existingIndex = state.cart.findIndex(i => i.id === item.id && JSON.stringify(i.selectedVariants) === JSON.stringify(item.selectedVariants) && JSON.stringify(i.selectedAddons) === JSON.stringify(item.selectedAddons) && i.notes === item.notes);
    if (existingIndex >= 0) {
      const newCart = [...state.cart];
      newCart[existingIndex].quantity += item.quantity;
      return { cart: newCart };
    }
    return { cart: [...state.cart, item] };
  }),
  removeFromCart: (cartId) => set((state) => ({
    cart: state.cart.filter(item => item.cartId !== cartId)
  })),
  updateQuantity: (cartId, quantity) => set((state) => ({
    cart: state.cart.map(item => item.cartId === cartId ? { ...item, quantity } : item)
  })),
  clearCart: () => set({ cart: [] }),
  
  isCartOpen: false,
  setCartOpen: (isCartOpen) => set({ isCartOpen }),
  
  activeCategory: 'all',
  setActiveCategory: (activeCategory) => set({ activeCategory }),
  
  searchQuery: '',
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  
  vegOnly: false,
  setVegOnly: (vegOnly) => set({ vegOnly }),

  isGameCenterOpen: false,
  setGameCenterOpen: (isGameCenterOpen) => set({ isGameCenterOpen }),
  activeGame: null,
  setActiveGame: (activeGame) => set({ activeGame }),

  isSnakeGameOpen: false,
  setSnakeGameOpen: (isSnakeGameOpen) => set({ isSnakeGameOpen }),
  discount: 0,
  setDiscount: (discount) => set({ discount }),
  promoCode: null,
  setPromoCode: (promoCode) => set({ promoCode }),

  isAIRecommendationOpen: false,
  setAIRecommendationOpen: (isAIRecommendationOpen) => set({ isAIRecommendationOpen }),
  aiRecommendations: [],
  setAIRecommendations: (aiRecommendations) => set({ aiRecommendations }),

  orders: [],
  addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
  updateOrderStatus: (orderId, status) => set((state) => ({
    orders: state.orders.map(order => order.id === orderId ? { ...order, status } : order)
  })),
  isOrderHistoryOpen: false,
  setOrderHistoryOpen: (isOrderHistoryOpen) => set({ isOrderHistoryOpen }),
  tableNumber: null,
  setTableNumber: (tableNumber) => set({ tableNumber })
}));
