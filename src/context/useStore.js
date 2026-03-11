import { create } from 'zustand';
export const useStore = create((set) => ({
    cart: [],
    addToCart: (book) => set((state) => ({ cart: [...state.cart, book] })),
}));