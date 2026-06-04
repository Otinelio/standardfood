import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useOrders } from "./ordersStore-DLDsh-9Q.mjs";
import { f as formatFCFA } from "./router-Byhh7QpW.mjs";
import { S as StatusBadge } from "./StatusBadge-B4JOjuUn.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { C as Clock, F as Flame, k as Printer } from "../_libs/lucide-react.mjs";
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
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const PIN_KEY = "sf_reception_pin";
const DEFAULT_PIN = "1234";
function Reception() {
  const [authed, setAuthed] = reactExports.useState(false);
  const [pin, setPin] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  reactExports.useEffect(() => {
    if (sessionStorage.getItem("sf_reception_auth") === "1") setAuthed(true);
  }, []);
  if (!authed) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-primary-dark text-white flex items-center justify-center px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/5 backdrop-blur rounded-3xl p-8 w-full max-w-sm border border-white/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-extrabold text-3xl", children: "StandardFood" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-2 text-gold font-semibold", children: "Accès Réception" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => {
        e.preventDefault();
        const stored = localStorage.getItem(PIN_KEY) || DEFAULT_PIN;
        if (pin === stored) {
          sessionStorage.setItem("sf_reception_auth", "1");
          setAuthed(true);
        } else setError("Code PIN incorrect");
      }, className: "mt-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", inputMode: "numeric", maxLength: 4, value: pin, onChange: (e) => setPin(e.target.value.replace(/\D/g, "")), className: "w-full text-center tracking-[1em] text-3xl bg-white/10 border border-white/20 rounded-xl py-4 outline-none focus:border-gold", placeholder: "••••" }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-xs mt-2 text-center", children: error }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "mt-5 w-full bg-gold text-foreground font-bold py-3 rounded-full", children: "Connexion" })
      ] })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dashboard, {});
}
function Dashboard() {
  const orders = useOrders((s) => s.orders);
  const setStatus = useOrders((s) => s.setStatus);
  const [, force] = reactExports.useState(0);
  const [tableInput, setTableInput] = reactExports.useState("1");
  reactExports.useEffect(() => {
    const beep = () => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g);
        g.connect(ctx.destination);
        o.frequency.value = 880;
        g.gain.value = 0.1;
        o.start();
        setTimeout(() => {
          o.stop();
          ctx.close();
        }, 200);
      } catch {
      }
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
    }, 5e3);
    return () => clearInterval(t);
  }, [orders.length]);
  const live = orders.filter((o) => o.status !== "Servie").sort((a, b) => b.timestamp - a.timestamp);
  const today = orders.filter((o) => new Date(o.timestamp).toDateString() === (/* @__PURE__ */ new Date()).toDateString());
  const topDish = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    today.forEach((o) => o.lines.forEach((l) => map.set(l.item.name, (map.get(l.item.name) || 0) + l.qty)));
    return [...map.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "—";
  }, [today]);
  const flow = ["En attente", "Confirmée", "En préparation", "Prête", "Servie"];
  const elapsed = (ts) => {
    const m = Math.floor((Date.now() - ts) / 6e4);
    return m < 1 ? "à l'instant" : `il y a ${m} min`;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-primary text-white px-6 py-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-extrabold text-xl", children: "Réception — StandardFood" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
        sessionStorage.removeItem("sf_reception_auth");
        location.reload();
      }, className: "text-xs text-white/80 hover:text-white", children: "Déconnexion" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-3 gap-6 p-6 max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-2xl flex items-center gap-2", children: [
          "Commandes en cours",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-normal bg-accent text-white px-2 py-0.5 rounded-full", children: live.length })
        ] }),
        live.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground bg-card border rounded-2xl p-8 text-center", children: "Aucune commande active" }),
        live.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { layout: true, className: "bg-card border rounded-2xl p-5 shadow-[var(--shadow-card)]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-extrabold text-3xl text-primary", children: [
                "Table ",
                o.tableNumber
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                elapsed(o.timestamp)
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: o.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 space-y-1 text-sm", children: o.lines.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              l.item.name,
              " x",
              l.qty
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: formatFCFA(l.item.price * l.qty) })
          ] }, l.item.id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t flex justify-between items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-gold", children: [
              "Total : ",
              formatFCFA(o.total)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 flex-wrap", children: flow.slice(flow.indexOf(o.status) + 1).slice(0, 1).map((next) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStatus(o.id, next), className: "px-3 py-1.5 rounded-full text-xs font-semibold bg-primary text-white hover:bg-primary-dark", children: next === "Confirmée" ? "Confirmer" : next === "En préparation" ? "En préparation" : next === "Prête" ? "Marquer Prête" : "Marquer Servie" }, next)) })
          ] })
        ] }, o.id))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border rounded-2xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold mb-3", children: "Aujourd'hui" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Commandes", value: today.length.toString() }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { label: "Chiffre d'affaires", value: formatFCFA(today.reduce((s, o) => s + o.total, 0)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: "Plat le plus commandé" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1 font-display font-bold", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-4 h-4 text-accent" }),
                topDish
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border rounded-2xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold mb-3", children: "QR Code Table" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: tableInput, onChange: (e) => setTableInput(e.target.value), className: "w-full border rounded-xl px-3 py-2 mb-3", placeholder: "N° de table" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { alt: "QR", src: `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(`${location.origin}/table/${tableInput}`)}`, className: "mx-auto rounded-xl border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground mt-2 break-all", children: [
            "/table/",
            tableInput
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => window.print(), className: "mt-3 w-full inline-flex items-center justify-center gap-2 bg-primary text-white py-2 rounded-full text-sm font-semibold", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "w-4 h-4" }),
            " Imprimer"
          ] })
        ] })
      ] })
    ] })
  ] });
}
function Stat({
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-wider", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      scale: 0.9
    }, animate: {
      scale: 1
    }, className: "font-display font-extrabold text-2xl text-primary", children: value }, value)
  ] });
}
export {
  Reception as component
};
