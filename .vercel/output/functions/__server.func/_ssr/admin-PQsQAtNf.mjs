import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useOrders } from "./ordersStore-DLDsh-9Q.mjs";
import { f as formatFCFA, M as MENU } from "./router-Byhh7QpW.mjs";
import { S as StatusBadge } from "./StatusBadge-B4JOjuUn.mjs";
import { R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, a as Bar, L as LineChart, b as Line } from "../_libs/recharts.mjs";
import "../_libs/zustand.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
import "../_libs/lucide-react.mjs";
import "../_libs/clsx.mjs";
import "../_libs/lodash.mjs";
import "../_libs/react-smooth.mjs";
import "../_libs/prop-types.mjs";
import "../_libs/fast-equals.mjs";
import "../_libs/tiny-invariant.mjs";
import "../_libs/react-is.mjs";
import "../_libs/d3-shape.mjs";
import "../_libs/d3-path.mjs";
import "../_libs/victory-vendor.mjs";
import "../_libs/d3-scale.mjs";
import "../_libs/internmap.mjs";
import "../_libs/d3-array.mjs";
import "../_libs/d3-time-format.mjs";
import "../_libs/d3-time.mjs";
import "../_libs/d3-interpolate.mjs";
import "../_libs/d3-color.mjs";
import "../_libs/d3-format.mjs";
import "../_libs/recharts-scale.mjs";
import "../_libs/decimal.js-light.mjs";
import "../_libs/eventemitter3.mjs";
const PIN_KEY = "sf_admin_pin";
const RECEPTION_PIN_KEY = "sf_reception_pin";
const DEFAULT_PIN = "9999";
function Admin() {
  const [authed, setAuthed] = reactExports.useState(false);
  const [pin, setPin] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (sessionStorage.getItem("sf_admin_auth") === "1") setAuthed(true);
  }, []);
  if (!authed) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-primary-dark text-white flex items-center justify-center px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/5 backdrop-blur rounded-3xl p-8 w-full max-w-sm border border-white/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-extrabold text-3xl", children: "StandardFood" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 text-gold font-semibold", children: "Accès Admin" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
        e.preventDefault();
        const stored = localStorage.getItem(PIN_KEY) || DEFAULT_PIN;
        if (pin === stored) {
          sessionStorage.setItem("sf_admin_auth", "1");
          setAuthed(true);
        } else setError("Code PIN incorrect");
      }, className: "mt-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", inputMode: "numeric", maxLength: 4, value: pin, onChange: (e) => setPin(e.target.value.replace(/\D/g, "")), className: "w-full text-center tracking-[1em] text-3xl bg-white/10 border border-white/20 rounded-xl py-4 outline-none focus:border-gold", placeholder: "••••" }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-xs mt-2 text-center", children: error }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "mt-5 w-full bg-gold text-foreground font-bold py-3 rounded-full", children: "Connexion" })
      ] })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, {});
}
function Panel() {
  const [tab, setTab] = reactExports.useState("analytics");
  const orders = useOrders((s) => s.orders);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-primary-dark text-white px-6 py-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-extrabold text-xl", children: "Admin — StandardFood" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
        sessionStorage.removeItem("sf_admin_auth");
        location.reload();
      }, className: "text-xs text-white/80 hover:text-white", children: "Déconnexion" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "border-b bg-card sticky top-0 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 flex gap-1 overflow-x-auto", children: [["analytics", "Analytics"], ["history", "Historique"], ["menu", "Menu"], ["settings", "Paramètres"]].map(([k, l]) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(k), className: `px-4 py-3 text-sm font-semibold border-b-2 transition ${tab === k ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`, children: l }, k)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "max-w-7xl mx-auto px-6 py-8", children: [
      tab === "analytics" && /* @__PURE__ */ jsxRuntimeExports.jsx(Analytics, { orders }),
      tab === "history" && /* @__PURE__ */ jsxRuntimeExports.jsx(History, { orders }),
      tab === "menu" && /* @__PURE__ */ jsxRuntimeExports.jsx(MenuMgmt, {}),
      tab === "settings" && /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, {})
    ] })
  ] });
}
function Analytics({
  orders
}) {
  const data = reactExports.useMemo(() => {
    const items = /* @__PURE__ */ new Map();
    orders.forEach((o) => o.lines.forEach((l) => items.set(l.item.name, (items.get(l.item.name) || 0) + l.qty)));
    return [...items.entries()].map(([name, qty]) => ({
      name,
      qty
    })).sort((a, b) => b.qty - a.qty).slice(0, 8);
  }, [orders]);
  const hourly = reactExports.useMemo(() => {
    const h = new Array(24).fill(0);
    orders.forEach((o) => {
      h[new Date(o.timestamp).getHours()]++;
    });
    return h.map((qty, hour) => ({
      hour: `${hour}h`,
      qty
    }));
  }, [orders]);
  const revenue = orders.reduce((s, o) => s + o.total, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Commandes totales", value: orders.length.toString() }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Chiffre d'affaires", value: formatFCFA(revenue) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { label: "Panier moyen", value: orders.length ? formatFCFA(Math.round(revenue / orders.length)) : "—" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border rounded-2xl p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold mb-4", children: "Plats les plus commandés" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-72", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(BarChart, { data, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "name", hide: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "qty", fill: "#1A7A2F", radius: [6, 6, 0, 0] })
      ] }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border rounded-2xl p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold mb-4", children: "Commandes par heure" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-64", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(LineChart, { data: hourly, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "hour" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { type: "monotone", dataKey: "qty", stroke: "#D42B2B", strokeWidth: 2 })
      ] }) }) })
    ] })
  ] });
}
function Card({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border rounded-2xl p-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-extrabold text-2xl text-primary mt-1", children: value })
  ] });
}
function History({
  orders
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border rounded-2xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted text-xs uppercase", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: "Date" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left", children: "Table" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left", children: "Articles" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right", children: "Total" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center", children: "Statut" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
      orders.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 5, className: "p-8 text-center text-muted-foreground", children: "Aucune commande" }) }),
      [...orders].reverse().map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: new Date(o.timestamp).toLocaleString("fr-FR") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { children: [
          "Table ",
          o.tableNumber
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { children: [
          o.lines.reduce((s, l) => s + l.qty, 0),
          " article(s)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right font-bold text-gold pr-4", children: formatFCFA(o.total) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: o.status }) })
      ] }, o.id))
    ] })
  ] }) });
}
function MenuMgmt() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border rounded-2xl overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted text-xs uppercase", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left", children: "Nom" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left", children: "Catégorie" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right", children: "Prix" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center", children: "Statut" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: MENU.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: m.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: m.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-right font-bold text-gold pr-4", children: formatFCFA(m.price) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-green-500" }),
          "Disponible"
        ] }) })
      ] }, m.id)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "p-4 text-xs text-muted-foreground border-t", children: "Gestion CRUD complète disponible dans la prochaine version." })
  ] });
}
function Settings() {
  const [recPin, setRecPin] = reactExports.useState(localStorage.getItem(RECEPTION_PIN_KEY) || "1234");
  const [adminPin, setAdminPin] = reactExports.useState(localStorage.getItem(PIN_KEY) || "9999");
  const [msg, setMsg] = reactExports.useState("");
  const save = () => {
    localStorage.setItem(RECEPTION_PIN_KEY, recPin);
    localStorage.setItem(PIN_KEY, adminPin);
    setMsg("Modifications enregistrées");
    setTimeout(() => setMsg(""), 2500);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border rounded-2xl p-6 max-w-xl space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl", children: "Paramètres" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Code PIN Réception", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { maxLength: 4, value: recPin, onChange: (e) => setRecPin(e.target.value.replace(/\D/g, "")), className: "border rounded-xl px-4 py-2 w-full bg-background" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { label: "Code PIN Admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { maxLength: 4, value: adminPin, onChange: (e) => setAdminPin(e.target.value.replace(/\D/g, "")), className: "border rounded-xl px-4 py-2 w-full bg-background" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: save, className: "bg-primary text-white px-5 py-2.5 rounded-full font-semibold", children: "Enregistrer" }),
    msg && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary text-sm", children: msg })
  ] });
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children })
  ] });
}
export {
  Admin as component
};
