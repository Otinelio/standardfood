import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { u as useCart, M as MENU, C as CATEGORIES, f as formatFCFA } from "./router-Byhh7QpW.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import { S as ShoppingCart, c as Plus } from "../_libs/lucide-react.mjs";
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
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/zustand.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const categoryColors = {
  "Fast Food": "bg-accent text-white",
  "Cuisine Africaine": "bg-primary text-white",
  "Pâtisserie": "bg-gold text-foreground",
  "Boissons": "bg-blue-500 text-white",
  "Box & Formules": "bg-primary-dark text-white"
};
const labelColors = {
  Populaire: "bg-accent text-white",
  Epice: "bg-orange-500 text-white",
  Veggie: "bg-primary text-white"
};
function MenuCard({ item }) {
  const add = useCart((s) => s.add);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.article,
    {
      whileHover: { y: -4, scale: 1.02 },
      transition: { type: "spring", stiffness: 280, damping: 22 },
      className: "bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] flex flex-col",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-48 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: item.image,
              alt: item.name,
              loading: "lazy",
              className: "w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${categoryColors[item.category]}`, children: item.category }),
          item.labels?.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${labelColors[l]}`,
              children: l
            },
            l
          ))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex-1 flex flex-col", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground", children: item.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 line-clamp-2 flex-1", children: item.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-gold text-lg", children: formatFCFA(item.price) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.button,
              {
                whileTap: { scale: 0.9 },
                onClick: () => add(item),
                className: "inline-flex items-center gap-1 bg-primary text-primary-foreground hover:bg-primary-dark transition rounded-full px-3 py-1.5 text-xs font-semibold",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
                  " Ajouter"
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
const tabs = ["Tout", ...CATEGORIES];
function MenuPage() {
  const [active, setActive] = reactExports.useState("Tout");
  const setCartOpen = useCart((s) => s.setOpen);
  const count = useCart((s) => s.count());
  const items = active === "Tout" ? MENU : MENU.filter((m) => m.category === active);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[60vh] flex items-end overflow-hidden pt-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=2000&q=80", alt: "Menu StandardFood", className: "absolute inset-0 w-full h-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/60 to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-7xl mx-auto px-6 pb-12 text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "text-sm text-white/70 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-gold", children: "Accueil" }),
          " / ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Menu" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-extrabold text-5xl md:text-6xl", children: "Notre Menu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-white/85 max-w-xl", children: "Tout ce qu'il vous faut, de l'entrée au dessert." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-16 z-40 bg-background/95 backdrop-blur border-b", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 py-3 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 min-w-max", children: tabs.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setActive(t), className: `px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition ${active === t ? "bg-primary text-white" : "bg-muted text-foreground hover:bg-primary/10"}`, children: t }, t)) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0,
      y: 10
    }, animate: {
      opacity: 1,
      y: 0
    }, exit: {
      opacity: 0,
      y: -10
    }, transition: {
      duration: 0.25
    }, className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(MenuCard, { item }, item.id)) }, active) }) }) }),
    count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.button, { initial: {
      y: 80,
      opacity: 0
    }, animate: {
      y: 0,
      opacity: 1
    }, onClick: () => setCartOpen(true), className: "fixed bottom-6 right-6 z-40 bg-primary text-white rounded-full px-5 py-3 shadow-[var(--shadow-glow)] flex items-center gap-2 font-semibold hover:bg-primary-dark", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5" }),
      "Voir le panier (",
      count,
      ")"
    ] })
  ] });
}
export {
  MenuPage as component
};
