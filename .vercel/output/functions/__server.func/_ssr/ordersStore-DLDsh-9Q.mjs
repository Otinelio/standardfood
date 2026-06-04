import { c as create, p as persist } from "../_libs/zustand.mjs";
const useOrders = create()(
  persist(
    (set) => ({
      orders: [],
      add: (o) => {
        const id = `o_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        set((s) => ({
          orders: [
            ...s.orders,
            { ...o, id, timestamp: Date.now(), status: "En attente" }
          ]
        }));
        return id;
      },
      setStatus: (id, status) => set((s) => ({
        orders: s.orders.map((o) => o.id === id ? { ...o, status } : o)
      }))
    }),
    { name: "sf_orders" }
  )
);
export {
  useOrders as u
};
