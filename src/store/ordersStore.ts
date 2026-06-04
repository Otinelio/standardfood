import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "./cartStore";

export type OrderStatus =
  | "En attente"
  | "Confirmée"
  | "En préparation"
  | "Prête"
  | "Servie";

export interface TableOrder {
  id: string;
  tableNumber: string;
  lines: CartLine[];
  total: number;
  timestamp: number;
  status: OrderStatus;
}

interface OrdersState {
  orders: TableOrder[];
  add: (o: Omit<TableOrder, "id" | "timestamp" | "status">) => string;
  setStatus: (id: string, status: OrderStatus) => void;
}

export const useOrders = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      add: (o) => {
        const id = `o_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        set((s) => ({
          orders: [
            ...s.orders,
            { ...o, id, timestamp: Date.now(), status: "En attente" },
          ],
        }));
        return id;
      },
      setStatus: (id, status) =>
        set((s) => ({
          orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)),
        })),
    }),
    { name: "sf_orders" },
  ),
);
