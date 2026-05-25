import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, CartItem, QuizState } from '@/types';

interface AppState {
  // Cart
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: () => number;
  cartCount: () => number;

  // Quiz
  quiz: QuizState;
  setQuizStep: (step: number) => void;
  setQuizAnswer: (answer: QuizState['answers'][0]) => void;
  setQuizEmail: (email: string) => void;
  completeQuiz: () => void;
  resetQuiz: () => void;

  // Auth (placeholder)
  isAuthenticated: boolean;
  user: { name: string; email: string } | null;
  login: (email: string, password: string) => void;
  logout: () => void;

  // Wishlist
  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  // UI
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Cart
      cart: [],
      addToCart: (product) => {
        const { cart } = get();
        const existing = cart.find((item) => item.product.id === product.id);
        if (existing) {
          set({
            cart: cart.map((item) =>
              item.product.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({ cart: [...cart, { product, quantity: 1 }] });
        }
      },
      removeFromCart: (productId) => {
        set({ cart: get().cart.filter((item) => item.product.id !== productId) });
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set({
          cart: get().cart.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        });
      },
      clearCart: () => set({ cart: [] }),
      cartTotal: () =>
        get().cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
      cartCount: () =>
        get().cart.reduce((sum, item) => sum + item.quantity, 0),

      // Quiz
      quiz: {
        currentStep: 1,
        answers: [],
        email: '',
        isComplete: false,
      },
      setQuizStep: (step) =>
        set({ quiz: { ...get().quiz, currentStep: step } }),
      setQuizAnswer: (answer) => {
        const { answers } = get().quiz;
        const filtered = answers.filter((a) => a.step !== answer.step);
        set({ quiz: { ...get().quiz, answers: [...filtered, answer] } });
      },
      setQuizEmail: (email) =>
        set({ quiz: { ...get().quiz, email } }),
      completeQuiz: () =>
        set({ quiz: { ...get().quiz, isComplete: true } }),
      resetQuiz: () =>
        set({
          quiz: { currentStep: 1, answers: [], email: '', isComplete: false },
        }),

      // Auth
      isAuthenticated: false,
      user: null,
      login: (email, _password) => {
        set({
          isAuthenticated: true,
          user: { name: email.split('@')[0], email },
        });
      },
      logout: () => {
        set({ isAuthenticated: false, user: null });
      },

      // Wishlist
      wishlist: [],
      toggleWishlist: (productId) => {
        const { wishlist } = get();
        if (wishlist.includes(productId)) {
          set({ wishlist: wishlist.filter((id) => id !== productId) });
        } else {
          set({ wishlist: [...wishlist, productId] });
        }
      },

      // UI
      isCartOpen: false,
      setCartOpen: (open) => set({ isCartOpen: open }),
      isMobileMenuOpen: false,
      setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
    }),
    {
      name: 'aia-skincare-store',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        quiz: state.quiz,
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
    }
  )
);
