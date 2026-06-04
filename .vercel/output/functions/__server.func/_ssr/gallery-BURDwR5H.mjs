import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { m as motion, A as AnimatePresence } from "../_libs/framer-motion.mjs";
import { X } from "../_libs/lucide-react.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
const photos = [{
  src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=70",
  cat: "Fast Food",
  alt: "Burger"
}, {
  src: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=70",
  cat: "Plats Africains",
  alt: "Plat africain"
}, {
  src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=70",
  cat: "Pâtisserie",
  alt: "Brownie"
}, {
  src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=70",
  cat: "Ambiance",
  alt: "Restaurant"
}, {
  src: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=900&q=70",
  cat: "Fast Food",
  alt: "Frites"
}, {
  src: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=70",
  cat: "Plats Africains",
  alt: "Riz"
}, {
  src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=70",
  cat: "Pâtisserie",
  alt: "Gâteau"
}, {
  src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=70",
  cat: "Ambiance",
  alt: "Salle"
}, {
  src: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=900&q=70",
  cat: "Fast Food",
  alt: "Double burger"
}, {
  src: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=900&q=70",
  cat: "Plats Africains",
  alt: "Poulet braisé"
}, {
  src: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=900&q=70",
  cat: "Pâtisserie",
  alt: "Crêpe"
}, {
  src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=70",
  cat: "Ambiance",
  alt: "Comptoir"
}];
const tabs = ["Tout", "Fast Food", "Plats Africains", "Pâtisserie", "Ambiance"];
function Gallery() {
  const [tab, setTab] = reactExports.useState("Tout");
  const [open, setOpen] = reactExports.useState(null);
  const items = tab === "Tout" ? photos : photos.filter((p) => p.cat === tab);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[50vh] flex items-end pt-16 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80", alt: "Galerie StandardFood", className: "absolute inset-0 w-full h-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-primary-dark to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-7xl mx-auto px-6 pb-10 text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-extrabold text-5xl md:text-6xl", children: "Galerie" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-white/85", children: "Plongez dans l'univers StandardFood." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-6 py-8 flex flex-wrap gap-2", children: tabs.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTab(t), className: `px-4 py-2 rounded-full text-sm font-semibold transition ${tab === t ? "bg-primary text-white" : "bg-muted hover:bg-primary/10"}`, children: t }, t)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-7xl mx-auto px-6 pb-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]", children: items.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
      opacity: 0,
      y: 20
    }, whileInView: {
      opacity: 1,
      y: 0
    }, viewport: {
      once: true
    }, transition: {
      delay: i % 8 * 0.05
    }, className: "mb-4 break-inside-avoid cursor-zoom-in overflow-hidden rounded-2xl bg-card", onClick: () => setOpen(p.src), children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: p.src, alt: p.alt, loading: "lazy", className: "w-full h-auto hover:scale-105 transition duration-500" }) }, p.src)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
      opacity: 0
    }, animate: {
      opacity: 1
    }, exit: {
      opacity: 0
    }, onClick: () => setOpen(null), className: "fixed inset-0 bg-black/90 z-[80] flex items-center justify-center p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setOpen(null), className: "absolute top-4 right-4 text-white p-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-7 h-7" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.img, { initial: {
        scale: 0.9
      }, animate: {
        scale: 1
      }, src: open, alt: "", className: "max-w-full max-h-full rounded-2xl" })
    ] }) })
  ] });
}
export {
  Gallery as component
};
