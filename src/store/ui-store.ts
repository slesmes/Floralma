"use client";

import { create } from "zustand";

interface AddedFeedback {
  /** Incrementa en cada añadido para disparar animaciones. */
  pulse: number;
  label: string;
}

interface UIState {
  isCartOpen: boolean;
  isMenuOpen: boolean;
  feedback: AddedFeedback;
  openCart: () => void;
  closeCart: () => void;
  toggleMenu: (open?: boolean) => void;
  notifyAdded: (label: string) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  isCartOpen: false,
  isMenuOpen: false,
  feedback: { pulse: 0, label: "" },
  openCart: () => set({ isCartOpen: true, isMenuOpen: false }),
  closeCart: () => set({ isCartOpen: false }),
  toggleMenu: (open) => set((s) => ({ isMenuOpen: open ?? !s.isMenuOpen })),
  notifyAdded: (label) => set((s) => ({ feedback: { pulse: s.feedback.pulse + 1, label } })),
}));
