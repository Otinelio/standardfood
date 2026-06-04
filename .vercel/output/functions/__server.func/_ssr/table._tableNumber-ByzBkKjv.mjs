import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { R as Route, M as MENU, f as formatFCFA, C as CATEGORIES } from "./router-Byhh7QpW.mjs";
import { u as useOrders } from "./ordersStore-DLDsh-9Q.mjs";
import { r as Table2, f as CircleCheckBig, c as Plus, b as Minus, T as Trash2, S as ShoppingCart } from "../_libs/lucide-react.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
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
import "../_libs/zustand.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const statusStyles = {
  "En attente": {
    dot: "bg-gray-400",
    label: "En attente"
  },
  "Confirmée": {
    dot: "bg-blue-500",
    label: "Confirmée"
  },
  "En préparation": {
    dot: "bg-orange-500",
    label: "En préparation"
  },
  "Prête": {
    dot: "bg-green-500",
    label: "Prête"
  },
  "Servie": {
    dot: "bg-gray-700",
    label: "Bon appétit !"
  }
};
function TablePage() {
  const {
    tableNumber
  } = Route.useParams();
  const [tab, setTab] = reactExports.useState("Tout");
  const [lines, setLines] = reactExports.useState([]);
  const [orderId, setOrderId] = reactExports.useState(null);
  const addOrder = useOrders((s) => s.add);
  const orders = useOrders((s) => s.orders);
  const items = tab === "Tout" ? MENU : MENU.filter((m) => m.category === tab);
  const total = lines.reduce((s, l) => s + l.item.price * l.qty, 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const add = (m) => setLines((ls) => {
    const ex = ls.find((l) => l.item.id === m.id);
    return ex ? ls.map((l) => l.item.id === m.id ? {
      ...l,
      qty: l.qty + 1
    } : l) : [...ls, {
      item: m,
      qty: 1
    }];
  });
  const dec = (id) => setLines((ls) => ls.map((l) => l.item.id === id ? {
    ...l,
    qty: l.qty - 1
  } : l).filter((l) => l.qty > 0));
  const remove = (id) => setLines((ls) => ls.filter((l) => l.item.id !== id));
  const send = () => {
    if (lines.length === 0) return;
    const id = addOrder({
      tableNumber,
      lines,
      total
    });
    setOrderId(id);
    setLines([]);
  };
  const myOrder = reactExports.useMemo(() => orders.find((o) => o.id === orderId), [orders, orderId]);
  reactExports.useEffect(() => {
    const t = setInterval(() => {
      useOrders.persist.rehydrate();
    }, 5e3);
    return () => clearInterval(t);
  }, []);
  if (myOrder) {
    const s = statusStyles[myOrder.status];
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-primary text-white py-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-extrabold text-2xl", children: "StandardFood" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 inline-flex items-center gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Table2, { className: "w-4 h-4" }),
          "Table ",
          tableNumber
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center px-6 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
          scale: 0
        }, animate: {
          scale: 1
        }, transition: {
          type: "spring"
        }, className: "w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-12 h-12 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 font-display font-extrabold text-2xl", children: "Votre commande a bien été reçue." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground", children: "La réception va confirmer dans quelques instants." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 w-full max-w-md bg-card border rounded-2xl p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-muted-foreground", children: "Suivre ma commande" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-muted", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-3 h-3 rounded-full ${s.dot} pulse-dot` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: s.label })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 text-left space-y-1.5 text-sm", children: [
            myOrder.lines.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                l.item.name,
                " x",
                l.qty
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: formatFCFA(l.item.price * l.qty) })
            ] }, l.item.id)),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t pt-2 mt-2 flex justify-between font-bold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: formatFCFA(myOrder.total) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOrderId(null), className: "mt-8 text-sm text-primary hover:underline", children: "Passer une nouvelle commande" })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex flex-col pb-28", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "bg-primary text-white py-5 text-center sticky top-0 z-30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-extrabold text-2xl", children: "StandardFood" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1 inline-flex items-center gap-2 text-sm bg-white/10 px-3 py-1 rounded-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Table2, { className: "w-4 h-4 text-gold" }),
        " Table ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold font-bold text-lg", children: tableNumber })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-[88px] z-20 bg-background/95 backdrop-blur border-b", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 overflow-x-auto flex gap-2", children: ["Tout", ...CATEGORIES].map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(t), className: `px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${tab === t ? "bg-primary text-white" : "bg-muted"}`, children: t }, t)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "p-4 grid sm:grid-cols-2 gap-3", children: items.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border rounded-2xl overflow-hidden flex", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: m.image, alt: m.name, loading: "lazy", className: "w-24 h-24 object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 flex-1 flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm", children: m.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 flex-1", children: m.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold font-bold text-sm", children: formatFCFA(m.price) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => add(m), className: "bg-primary text-white p-1.5 rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }) })
        ] })
      ] })
    ] }, m.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      y: 100
    }, animate: {
      y: 0
    }, exit: {
      y: 100
    }, className: "fixed bottom-0 inset-x-0 bg-primary text-white p-4 z-40 shadow-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { className: "text-xs text-white/80 cursor-pointer", children: [
          count,
          " article(s) — voir le détail"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 space-y-1 text-sm", children: lines.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-white/10 rounded-lg px-2 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate", children: l.item.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => dec(l.item.id), className: "p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 text-center", children: l.qty }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => add(l.item), className: "p-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(l.item.id), className: "p-1 text-red-300", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" }) })
          ] })
        ] }, l.item.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: send, className: "w-full bg-gold text-foreground font-bold py-3 rounded-full inline-flex items-center justify-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-4 h-4" }),
        " Envoyer la commande — ",
        formatFCFA(total)
      ] })
    ] }) }) })
  ] });
}
export {
  TablePage as component
};
