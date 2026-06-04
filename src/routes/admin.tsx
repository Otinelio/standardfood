import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from "recharts";
import { useOrders } from "@/store/ordersStore";
import { formatFCFA, MENU } from "@/data/menu";
import { StatusBadge } from "@/components/StatusBadge";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — StandardFood" }] }),
  component: Admin,
});

const PIN_KEY = "sf_admin_pin";
const RECEPTION_PIN_KEY = "sf_reception_pin";
const DEFAULT_PIN = "9999";

function Admin() {
  const [authed, setAuthed] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem("sf_admin_auth") === "1") setAuthed(true);
  }, []);

  if (!authed) {
    return (
      <div className="min-h-screen bg-primary-dark text-white flex items-center justify-center px-6">
        <div className="bg-white/5 backdrop-blur rounded-3xl p-8 w-full max-w-sm border border-white/10">
          <div className="text-center">
            <div className="font-display font-extrabold text-3xl">StandardFood</div>
            <h1 className="mt-2 text-gold font-semibold">Accès Admin</h1>
          </div>
          <form onSubmit={(e) => {
            e.preventDefault();
            const stored = localStorage.getItem(PIN_KEY) || DEFAULT_PIN;
            if (pin === stored) { sessionStorage.setItem("sf_admin_auth", "1"); setAuthed(true); }
            else setError("Code PIN incorrect");
          }} className="mt-8">
            <input type="password" inputMode="numeric" maxLength={4} value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} className="w-full text-center tracking-[1em] text-3xl bg-white/10 border border-white/20 rounded-xl py-4 outline-none focus:border-gold" placeholder="••••" />
            {error && <p className="text-accent text-xs mt-2 text-center">{error}</p>}
            <button className="mt-5 w-full bg-gold text-foreground font-bold py-3 rounded-full">Connexion</button>
          </form>
        </div>
      </div>
    );
  }
  return <Panel />;
}

type Tab = "menu" | "history" | "analytics" | "settings";

function Panel() {
  const [tab, setTab] = useState<Tab>("analytics");
  const orders = useOrders((s) => s.orders);

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary-dark text-white px-6 py-4 flex items-center justify-between">
        <div className="font-display font-extrabold text-xl">Admin — StandardFood</div>
        <button onClick={() => { sessionStorage.removeItem("sf_admin_auth"); location.reload(); }} className="text-xs text-white/80 hover:text-white">Déconnexion</button>
      </header>
      <nav className="border-b bg-card sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto">
          {([["analytics", "Analytics"], ["history", "Historique"], ["menu", "Menu"], ["settings", "Paramètres"]] as const).map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`px-4 py-3 text-sm font-semibold border-b-2 transition ${tab === k ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}>{l}</button>
          ))}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {tab === "analytics" && <Analytics orders={orders} />}
        {tab === "history" && <History orders={orders} />}
        {tab === "menu" && <MenuMgmt />}
        {tab === "settings" && <Settings />}
      </main>
    </div>
  );
}

function Analytics({ orders }: { orders: ReturnType<typeof useOrders.getState>["orders"] }) {
  const data = useMemo(() => {
    const items = new Map<string, number>();
    orders.forEach((o) => o.lines.forEach((l) => items.set(l.item.name, (items.get(l.item.name) || 0) + l.qty)));
    return [...items.entries()].map(([name, qty]) => ({ name, qty })).sort((a, b) => b.qty - a.qty).slice(0, 8);
  }, [orders]);

  const hourly = useMemo(() => {
    const h = new Array(24).fill(0);
    orders.forEach((o) => { h[new Date(o.timestamp).getHours()]++; });
    return h.map((qty, hour) => ({ hour: `${hour}h`, qty }));
  }, [orders]);

  const revenue = orders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-3 gap-4">
        <Card label="Commandes totales" value={orders.length.toString()} />
        <Card label="Chiffre d'affaires" value={formatFCFA(revenue)} />
        <Card label="Panier moyen" value={orders.length ? formatFCFA(Math.round(revenue / orders.length)) : "—"} />
      </div>
      <div className="bg-card border rounded-2xl p-5">
        <h3 className="font-display font-bold mb-4">Plats les plus commandés</h3>
        <div className="h-72">
          <ResponsiveContainer>
            <BarChart data={data}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" hide /><YAxis /><Tooltip /><Bar dataKey="qty" fill="#1A7A2F" radius={[6, 6, 0, 0]} /></BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-card border rounded-2xl p-5">
        <h3 className="font-display font-bold mb-4">Commandes par heure</h3>
        <div className="h-64">
          <ResponsiveContainer>
            <LineChart data={hourly}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="hour" /><YAxis /><Tooltip /><Line type="monotone" dataKey="qty" stroke="#D42B2B" strokeWidth={2} /></LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card border rounded-2xl p-5">
      <div className="text-xs text-muted-foreground uppercase tracking-wider">{label}</div>
      <div className="font-display font-extrabold text-2xl text-primary mt-1">{value}</div>
    </div>
  );
}

function History({ orders }: { orders: ReturnType<typeof useOrders.getState>["orders"] }) {
  return (
    <div className="bg-card border rounded-2xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-muted text-xs uppercase">
          <tr><th className="px-4 py-3 text-left">Date</th><th className="text-left">Table</th><th className="text-left">Articles</th><th className="text-right">Total</th><th className="text-center">Statut</th></tr>
        </thead>
        <tbody>
          {orders.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">Aucune commande</td></tr>}
          {[...orders].reverse().map((o) => (
            <tr key={o.id} className="border-t">
              <td className="px-4 py-3">{new Date(o.timestamp).toLocaleString("fr-FR")}</td>
              <td>Table {o.tableNumber}</td>
              <td>{o.lines.reduce((s, l) => s + l.qty, 0)} article(s)</td>
              <td className="text-right font-bold text-gold pr-4">{formatFCFA(o.total)}</td>
              <td className="text-center"><StatusBadge status={o.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MenuMgmt() {
  return (
    <div className="bg-card border rounded-2xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-muted text-xs uppercase"><tr><th className="px-4 py-3 text-left">Nom</th><th className="text-left">Catégorie</th><th className="text-right">Prix</th><th className="text-center">Statut</th></tr></thead>
        <tbody>
          {MENU.map((m) => (
            <tr key={m.id} className="border-t">
              <td className="px-4 py-3 font-medium">{m.name}</td>
              <td>{m.category}</td>
              <td className="text-right font-bold text-gold pr-4">{formatFCFA(m.price)}</td>
              <td className="text-center"><span className="inline-flex items-center gap-1 text-xs"><span className="w-2 h-2 rounded-full bg-green-500" />Disponible</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="p-4 text-xs text-muted-foreground border-t">Gestion CRUD complète disponible dans la prochaine version.</p>
    </div>
  );
}

function Settings() {
  const [recPin, setRecPin] = useState(localStorage.getItem(RECEPTION_PIN_KEY) || "1234");
  const [adminPin, setAdminPin] = useState(localStorage.getItem(PIN_KEY) || "9999");
  const [msg, setMsg] = useState("");

  const save = () => {
    localStorage.setItem(RECEPTION_PIN_KEY, recPin);
    localStorage.setItem(PIN_KEY, adminPin);
    setMsg("Modifications enregistrées");
    setTimeout(() => setMsg(""), 2500);
  };

  return (
    <div className="bg-card border rounded-2xl p-6 max-w-xl space-y-5">
      <h3 className="font-display font-bold text-xl">Paramètres</h3>
      <Field label="Code PIN Réception"><input maxLength={4} value={recPin} onChange={(e) => setRecPin(e.target.value.replace(/\D/g, ""))} className="border rounded-xl px-4 py-2 w-full bg-background" /></Field>
      <Field label="Code PIN Admin"><input maxLength={4} value={adminPin} onChange={(e) => setAdminPin(e.target.value.replace(/\D/g, ""))} className="border rounded-xl px-4 py-2 w-full bg-background" /></Field>
      <button onClick={save} className="bg-primary text-white px-5 py-2.5 rounded-full font-semibold">Enregistrer</button>
      {msg && <p className="text-primary text-sm">{msg}</p>}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
