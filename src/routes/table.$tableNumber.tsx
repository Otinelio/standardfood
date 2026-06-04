import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, Plus, Minus, Trash2, ShoppingCart, Table2 } from "lucide-react";
import { MENU, CATEGORIES, formatFCFA, type MenuItem } from "@/data/menu";
import { useOrders, type OrderStatus } from "@/store/ordersStore";

export const Route = createFileRoute("/table/$tableNumber")({
  head: () => ({ meta: [{ title: "Commander à table — StandardFood" }] }),
  component: TablePage,
});

interface Line { item: MenuItem; qty: number }

const statusStyles: Record<OrderStatus, { dot: string; label: string }> = {
  "En attente": { dot: "bg-gray-400", label: "En attente" },
  "Confirmée": { dot: "bg-blue-500", label: "Confirmée" },
  "En préparation": { dot: "bg-orange-500", label: "En préparation" },
  "Prête": { dot: "bg-green-500", label: "Prête" },
  "Servie": { dot: "bg-gray-700", label: "Bon appétit !" },
};

function TablePage() {
  const { tableNumber } = Route.useParams();
  const [tab, setTab] = useState<string>("Tout");
  const [lines, setLines] = useState<Line[]>([]);
  const [orderId, setOrderId] = useState<string | null>(null);
  const addOrder = useOrders((s) => s.add);
  const orders = useOrders((s) => s.orders);

  const items = tab === "Tout" ? MENU : MENU.filter((m) => m.category === tab);
  const total = lines.reduce((s, l) => s + l.item.price * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);

  const add = (m: MenuItem) =>
    setLines((ls) => {
      const ex = ls.find((l) => l.item.id === m.id);
      return ex ? ls.map((l) => (l.item.id === m.id ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { item: m, qty: 1 }];
    });
  const dec = (id: string) =>
    setLines((ls) => ls.map((l) => (l.item.id === id ? { ...l, qty: l.qty - 1 } : l)).filter((l) => l.qty > 0));
  const remove = (id: string) => setLines((ls) => ls.filter((l) => l.item.id !== id));

  const send = () => {
    if (lines.length === 0) return;
    const id = addOrder({ tableNumber, lines, total });
    setOrderId(id);
    setLines([]);
  };

  const myOrder = useMemo(() => orders.find((o) => o.id === orderId), [orders, orderId]);

  // Poll every 5s to refresh — Zustand persist syncs across tabs via storage events
  useEffect(() => {
    const t = setInterval(() => {
      useOrders.persist.rehydrate();
    }, 5000);
    return () => clearInterval(t);
  }, []);

  if (myOrder) {
    const s = statusStyles[myOrder.status];
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="bg-primary text-white py-6 text-center">
          <div className="font-display font-extrabold text-2xl">StandardFood</div>
          <div className="mt-1 inline-flex items-center gap-2 text-sm"><Table2 className="w-4 h-4" />Table {tableNumber}</div>
        </header>
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }} className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-primary" />
          </motion.div>
          <h2 className="mt-6 font-display font-extrabold text-2xl">Votre commande a bien été reçue.</h2>
          <p className="mt-2 text-muted-foreground">La réception va confirmer dans quelques instants.</p>

          <div className="mt-10 w-full max-w-md bg-card border rounded-2xl p-6">
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Suivre ma commande</div>
            <div className="mt-3 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-muted">
              <span className={`w-3 h-3 rounded-full ${s.dot} pulse-dot`} />
              <span className="font-semibold">{s.label}</span>
            </div>
            <div className="mt-5 text-left space-y-1.5 text-sm">
              {myOrder.lines.map((l) => (
                <div key={l.item.id} className="flex justify-between">
                  <span>{l.item.name} x{l.qty}</span>
                  <span className="text-muted-foreground">{formatFCFA(l.item.price * l.qty)}</span>
                </div>
              ))}
              <div className="border-t pt-2 mt-2 flex justify-between font-bold">
                <span>Total</span><span className="text-gold">{formatFCFA(myOrder.total)}</span>
              </div>
            </div>
          </div>
          <button onClick={() => setOrderId(null)} className="mt-8 text-sm text-primary hover:underline">Passer une nouvelle commande</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col pb-28">
      <header className="bg-primary text-white py-5 text-center sticky top-0 z-30">
        <div className="font-display font-extrabold text-2xl">StandardFood</div>
        <div className="mt-1 inline-flex items-center gap-2 text-sm bg-white/10 px-3 py-1 rounded-full">
          <Table2 className="w-4 h-4 text-gold" /> Table <span className="text-gold font-bold text-lg">{tableNumber}</span>
        </div>
      </header>

      <div className="sticky top-[88px] z-20 bg-background/95 backdrop-blur border-b">
        <div className="px-4 py-3 overflow-x-auto flex gap-2">
          {["Tout", ...CATEGORIES].map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${tab === t ? "bg-primary text-white" : "bg-muted"}`}>{t}</button>
          ))}
        </div>
      </div>

      <main className="p-4 grid sm:grid-cols-2 gap-3">
        {items.map((m) => (
          <div key={m.id} className="bg-card border rounded-2xl overflow-hidden flex">
            <img src={m.image} alt={m.name} loading="lazy" className="w-24 h-24 object-cover" />
            <div className="p-3 flex-1 flex flex-col">
              <h3 className="font-display font-bold text-sm">{m.name}</h3>
              <p className="text-xs text-muted-foreground line-clamp-2 flex-1">{m.description}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-gold font-bold text-sm">{formatFCFA(m.price)}</span>
                <button onClick={() => add(m)} className="bg-primary text-white p-1.5 rounded-full"><Plus className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </main>

      {/* Sticky cart bar */}
      <AnimatePresence>
        {count > 0 && (
          <motion.div initial={{ y: 100 }} animate={{ y: 0 }} exit={{ y: 100 }} className="fixed bottom-0 inset-x-0 bg-primary text-white p-4 z-40 shadow-2xl">
            <div className="max-w-2xl mx-auto">
              <details className="mb-3">
                <summary className="text-xs text-white/80 cursor-pointer">{count} article(s) — voir le détail</summary>
                <div className="mt-2 space-y-1 text-sm">
                  {lines.map((l) => (
                    <div key={l.item.id} className="flex items-center justify-between bg-white/10 rounded-lg px-2 py-1">
                      <span className="flex-1 truncate">{l.item.name}</span>
                      <div className="flex items-center gap-1">
                        <button onClick={() => dec(l.item.id)} className="p-1"><Minus className="w-3 h-3" /></button>
                        <span className="w-5 text-center">{l.qty}</span>
                        <button onClick={() => add(l.item)} className="p-1"><Plus className="w-3 h-3" /></button>
                        <button onClick={() => remove(l.item.id)} className="p-1 text-red-300"><Trash2 className="w-3 h-3" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </details>
              <button onClick={send} className="w-full bg-gold text-foreground font-bold py-3 rounded-full inline-flex items-center justify-center gap-2">
                <ShoppingCart className="w-4 h-4" /> Envoyer la commande — {formatFCFA(total)}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
