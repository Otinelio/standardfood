import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MenuItem } from "@/data/menu";

export interface CartLine {
  item: MenuItem;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  lastBump: number;
  add: (item: MenuItem) => void;
  remove: (id: string) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  clear: () => void;
  setOpen: (v: boolean) => void;
  total: () => number;
  count: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      lastBump: 0,
      add: (item) =>
        set((s) => {
          const existing = s.lines.find((l) => l.item.id === item.id);
          const lines = existing
            ? s.lines.map((l) =>
                l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l,
              )
            : [...s.lines, { item, qty: 1 }];
          return { lines, lastBump: Date.now() };
        }),
      remove: (id) => set((s) => ({ lines: s.lines.filter((l) => l.item.id !== id) })),
      inc: (id) =>
        set((s) => ({
          lines: s.lines.map((l) => (l.item.id === id ? { ...l, qty: l.qty + 1 } : l)),
        })),
      dec: (id) =>
        set((s) => ({
          lines: s.lines
            .map((l) => (l.item.id === id ? { ...l, qty: l.qty - 1 } : l))
            .filter((l) => l.qty > 0),
        })),
      clear: () => set({ lines: [] }),
      setOpen: (v) => set({ isOpen: v }),
      total: () => get().lines.reduce((s, l) => s + l.item.price * l.qty, 0),
      count: () => get().lines.reduce((s, l) => s + l.qty, 0),
    }),
    { name: "sf_cart" },
  ),
);
