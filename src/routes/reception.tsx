import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Flame, Printer } from "lucide-react";
import { useOrders, type OrderStatus } from "@/store/ordersStore";
import { formatFCFA } from "@/data/menu";
import { StatusBadge } from "@/components/StatusBadge";

export const Route = createFileRoute("/reception")({
  head: () => ({ meta: [{ title: "Réception — StandardFood" }] }),
  component: Reception,
});

const PIN_KEY = "sf_reception_pin";
const DEFAULT_PIN = "1234";

function Reception() {
  const [authed, setAuthed] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem("sf_reception_auth") === "1") setAuthed(true);
  }, []);

  if (!authed) {
    return (
      <div className="min-h-screen bg-primary-dark text-white flex items-center justify-center px-6">
        <div className="bg-white/5 backdrop-blur rounded-3xl p-8 w-full max-w-sm border border-white/10">
          <div className="text-center">
            <div className="font-display font-extrabold text-3xl">StandardFood</div>
            <h1 className="mt-2 text-gold font-semibold">Accès Réception</h1>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const stored = localStorage.getItem(PIN_KEY) || DEFAULT_PIN;
              if (pin === stored) {
                sessionStorage.setItem("sf_reception_auth", "1");
                setAuthed(true);
              } else setError("Code PIN incorrect");
            }}
            className="mt-8"
          >
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
              className="w-full text-center tracking-[1em] text-3xl bg-white/10 border border-white/20 rounded-xl py-4 outline-none focus:border-gold"
              placeholder="••••"
            />
            {error && <p className="text-accent text-xs mt-2 text-center">{error}</p>}
            <button className="mt-5 w-full bg-gold text-foreground font-bold py-3 rounded-full">Connexion</button>
          </form>
        </div>
      </div>
    );
  }

  return <Dashboard />;
}

function Dashboard() {
  const orders = useOrders((s) => s.orders);
  const setStatus = useOrders((s) => s.setStatus);
  const [, force] = useState(0);
  const [tableInput, setTableInput] = useState("1");

  useEffect(() => {
    const beep = () => {
      try {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const o = ctx.createOscillator(); const g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.frequency.value = 880; g.gain.value = 0.1;
        o.start(); setTimeout(() => { o.stop(); ctx.close(); }, 200);
      } catch {}
    };
    let lastCount = orders.length;
    const t = setInterval(() => {
      useOrders.persist.rehydrate();
      force((n) => n + 1);
      const cur = useOrders.getState().orders;
      const pending = cur.filter((o) => o.status !== "Servie").length;
      if (cur.length > lastCount) beep();
      lastCount = cur.length;
      document.title = pending ? `(${pending}) Nouvelles Commandes — Réception` : "Réception — StandardFood";
    }, 5000);
    return () => clearInterval(t);
  }, [orders.length]);

  const live = orders.filter((o) => o.status !== "Servie").sort((a, b) => b.timestamp - a.timestamp);
  const today = orders.filter((o) => new Date(o.timestamp).toDateString() === new Date().toDateString());

  const topDish = useMemo(() => {
    const map = new Map<string, number>();
    today.forEach((o) => o.lines.forEach((l) => map.set(l.item.name, (map.get(l.item.name) || 0) + l.qty)));
    return [...map.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
  }, [today]);

  const flow: OrderStatus[] = ["En attente", "Confirmée", "En préparation", "Prête", "Servie"];

  const elapsed = (ts: number) => {
    const m = Math.floor((Date.now() - ts) / 60000);
    return m < 1 ? "à l'instant" : `il y a ${m} min`;
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-white px-6 py-4 flex items-center justify-between">
        <div className="font-display font-extrabold text-xl">Réception — StandardFood</div>
        <button onClick={() => { sessionStorage.removeItem("sf_reception_auth"); location.reload(); }} className="text-xs text-white/80 hover:text-white">Déconnexion</button>
      </header>

      <div className="grid lg:grid-cols-3 gap-6 p-6 max-w-7xl mx-auto">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-display font-bold text-2xl flex items-center gap-2">
            Commandes en cours
            <span className="text-sm font-normal bg-accent text-white px-2 py-0.5 rounded-full">{live.length}</span>
          </h2>
          {live.length === 0 && <p className="text-muted-foreground bg-card border rounded-2xl p-8 text-center">Aucune commande active</p>}
          {live.map((o) => (
            <motion.div key={o.id} layout className="bg-card border rounded-2xl p-5 shadow-[var(--shadow-card)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-display font-extrabold text-3xl text-primary">Table {o.tableNumber}</div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1"><Clock className="w-3 h-3" />{elapsed(o.timestamp)}</div>
                </div>
                <StatusBadge status={o.status} />
              </div>
              <div className="mt-4 space-y-1 text-sm">
                {o.lines.map((l) => (
                  <div key={l.item.id} className="flex justify-between">
                    <span>{l.item.name} x{l.qty}</span>
                    <span className="text-muted-foreground">{formatFCFA(l.item.price * l.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t flex justify-between items-center">
                <span className="font-bold text-gold">Total : {formatFCFA(o.total)}</span>
                <div className="flex gap-2 flex-wrap">
                  {flow.slice(flow.indexOf(o.status) + 1).slice(0, 1).map((next) => (
                    <button key={next} onClick={() => setStatus(o.id, next)} className="px-3 py-1.5 rounded-full text-xs font-semibold bg-primary text-white hover:bg-primary-dark">
                      {next === "Confirmée" ? "Confirmer" : next === "En préparation" ? "En préparation" : next === "Prête" ? "Marquer Prête" : "Marquer Servie"}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <aside className="space-y-4">
          <div className="bg-card border rounded-2xl p-5">
            <h3 className="font-display font-bold mb-3">Aujourd'hui</h3>
            <div className="space-y-3">
              <Stat label="Commandes" value={today.length.toString()} />
              <Stat label="Chiffre d'affaires" value={formatFCFA(today.reduce((s, o) => s + o.total, 0))} />
              <div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Plat le plus commandé</div>
                <div className="flex items-center gap-2 mt-1 font-display font-bold"><Flame className="w-4 h-4 text-accent" />{topDish}</div>
              </div>
            </div>
          </div>

          <div className="bg-card border rounded-2xl p-5">
            <h3 className="font-display font-bold mb-3">QR Code Table</h3>
            <input type="number" value={tableInput} onChange={(e) => setTableInput(e.target.value)} className="w-full border rounded-xl px-3 py-2 mb-3" placeholder="N° de table" />
            <img alt="QR" src={`https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(`${location.origin}/table/${tableInput}`)}`} className="mx-auto rounded-xl border" />
            <p className="text-center text-xs text-muted-foreground mt-2 break-all">/table/{tableInput}</p>
            <button onClick={() => window.print()} className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-primary text-white py-2 rounded-full text-sm font-semibold">
              <Printer className="w-4 h-4" /> Imprimer
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs text-muted-foreground uppercase tracking-wider">{label}</div>
      <motion.div key={value} initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="font-display font-extrabold text-2xl text-primary">{value}</motion.div>
    </div>
  );
}
