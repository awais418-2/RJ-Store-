"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  qty: number;
};

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "qty">) => void;
  removeItem: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clear: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((entry) => entry.id === item.id);

          if (existing) {
            return {
              items: state.items.map((entry) =>
                entry.id === item.id ? { ...entry, qty: entry.qty + 1 } : entry
              ),
            };
          }

          return {
            items: [...state.items, { ...item, qty: 1 }],
          };
        }),
      removeItem: (id) => set((state) => ({ items: state.items.filter((entry) => entry.id !== id) })),
      updateQty: (id, qty) =>
        set((state) => ({
          items: state.items.map((entry) =>
            entry.id === id ? { ...entry, qty: Math.max(1, Math.trunc(qty) || 1) } : entry
          ),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "rj-store-cart",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
