import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, b as useRouterState, O as Outlet, H as HeadContent, S as Scripts, d as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as create, p as persist } from "../_libs/zustand.mjs";
import { A as AnimatePresence, m as motion } from "../_libs/framer-motion.mjs";
import { S as ShoppingCart, X, M as Menu, a as MapPin, P as Phone, C as Clock, E as ExternalLink, T as Trash2, b as Minus, c as Plus, U as UtensilsCrossed, d as ShoppingBag, e as Truck, f as CircleCheckBig, g as User, h as MessageCircle } from "../_libs/lucide-react.mjs";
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
const appCss = "/assets/styles-Bj9an4mH.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const useCart = create()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      lastBump: 0,
      add: (item) => set((s) => {
        const existing = s.lines.find((l) => l.item.id === item.id);
        const lines = existing ? s.lines.map(
          (l) => l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l
        ) : [...s.lines, { item, qty: 1 }];
        return { lines, lastBump: Date.now() };
      }),
      remove: (id) => set((s) => ({ lines: s.lines.filter((l) => l.item.id !== id) })),
      inc: (id) => set((s) => ({
        lines: s.lines.map((l) => l.item.id === id ? { ...l, qty: l.qty + 1 } : l)
      })),
      dec: (id) => set((s) => ({
        lines: s.lines.map((l) => l.item.id === id ? { ...l, qty: l.qty - 1 } : l).filter((l) => l.qty > 0)
      })),
      clear: () => set({ lines: [] }),
      setOpen: (v) => set({ isOpen: v }),
      total: () => get().lines.reduce((s, l) => s + l.item.price * l.qty, 0),
      count: () => get().lines.reduce((s, l) => s + l.qty, 0)
    }),
    { name: "sf_cart" }
  )
);
const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "À Propos" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Nos Adresses" },
  { to: "/reserve", label: "Réserver" }
];
function Navbar() {
  const [scrolled, setScrolled] = reactExports.useState(false);
  const [open, setOpen] = reactExports.useState(false);
  const { pathname } = useRouterState({ select: (s) => s.location });
  const count = useCart((s) => s.count());
  const lastBump = useCart((s) => s.lastBump);
  const setCartOpen = useCart((s) => s.setOpen);
  const onHero = pathname === "/" && !scrolled;
  reactExports.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  reactExports.useEffect(() => setOpen(false), [pathname]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: `fixed top-0 inset-x-0 z-50 transition-all duration-300 ${onHero ? "bg-transparent text-white" : "bg-white/95 backdrop-blur-md text-foreground shadow-sm"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-1 font-display font-extrabold text-xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: onHero ? "text-white" : "text-primary", children: "Standard" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: onHero ? "text-gold" : "text-primary", children: "Food" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-accent ml-0.5 mb-2" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden lg:flex items-center gap-1", children: links.map((l) => {
            const active = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: l.to,
                className: `relative px-3 py-2 text-sm font-medium transition-colors ${active ? onHero ? "text-gold" : "text-primary" : onHero ? "text-white/90 hover:text-white" : "text-foreground/80 hover:text-primary"}`,
                children: [
                  l.label,
                  active && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.span,
                    {
                      layoutId: "navpill",
                      className: `absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full ${onHero ? "bg-gold" : "bg-primary"}`
                    }
                  )
                ]
              },
              l.to
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.button,
              {
                onClick: () => setCartOpen(true),
                animate: lastBump ? { scale: [1, 1.2, 1] } : {},
                className: `relative p-2 rounded-full transition ${onHero ? "hover:bg-white/10" : "hover:bg-muted"}`,
                "aria-label": "Panier",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5" }),
                  count > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center", children: count })
                ]
              },
              lastBump
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/menu",
                className: "hidden md:inline-flex items-center bg-primary text-primary-foreground hover:opacity-90 px-4 py-2 rounded-full text-sm font-semibold shadow-[var(--shadow-glow)]",
                children: "Commander"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                className: "lg:hidden p-2 rounded-md",
                onClick: () => setOpen((v) => !v),
                "aria-label": "Menu",
                children: open ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-6 h-6" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "w-6 h-6" })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { height: 0, opacity: 0 },
            animate: { height: "auto", opacity: 1 },
            exit: { height: 0, opacity: 0 },
            transition: { duration: 0.25 },
            className: "lg:hidden overflow-hidden bg-white text-foreground border-t",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "px-4 py-3 flex flex-col", children: [
              links.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: l.to,
                  className: "py-3 border-b border-border/60 font-medium hover:text-primary",
                  children: l.label
                },
                l.to
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/menu",
                  className: "mt-3 bg-primary text-primary-foreground text-center px-4 py-3 rounded-full font-semibold",
                  children: "Commander"
                }
              )
            ] })
          }
        ) })
      ]
    }
  );
}
const img = (q, w = 800) => `https://images.unsplash.com/${q}?auto=format&fit=crop&w=${w}&q=70`;
const MENU = [
  // Fast Food
  { id: "ff1", name: "Burger Classic", description: "Steak haché, salade, tomate, cornichons, sauce maison", price: 2500, category: "Fast Food", labels: ["Populaire"], image: img("photo-1568901346375-23c9450c58cd") },
  { id: "ff2", name: "Burger Chicken", description: "Escalope de poulet crispy, salade, mayonnaise épicée", price: 2800, category: "Fast Food", image: img("photo-1606755962773-d324e0a13086") },
  { id: "ff3", name: "Double Smash Burger", description: "Double steak, double fromage, sauce spéciale", price: 3500, category: "Fast Food", labels: ["Populaire"], image: img("photo-1586190848861-99aa4a171e90") },
  { id: "ff4", name: "Pizza Margherita", description: "Sauce tomate, mozzarella, basilic frais", price: 3e3, category: "Fast Food", image: img("photo-1604382354936-07c5d9983bd3") },
  { id: "ff5", name: "Pizza Poulet BBQ", description: "Poulet grillé, oignons, poivrons, sauce BBQ", price: 3500, category: "Fast Food", image: img("photo-1565299624946-b28f40a0ae38") },
  { id: "ff6", name: "Nuggets x6", description: "Nuggets croustillants, sauce ketchup ou mayo", price: 1500, category: "Fast Food", image: img("photo-1562967916-eb82221dfb92") },
  { id: "ff7", name: "Wings Épicés x8", description: "Ailes marinées sauce pimentée", price: 2e3, category: "Fast Food", labels: ["Epice"], image: img("photo-1527477396000-e27163b481c2") },
  { id: "ff8", name: "Frites Maison", description: "Frites dorées assaisonnées", price: 800, category: "Fast Food", image: img("photo-1576107232684-1279f390859f") },
  { id: "ff9", name: "Sandwich Club", description: "Jambon, œuf, salade, tomate, mayo", price: 2200, category: "Fast Food", image: img("photo-1567234669003-dce7a7a88821") },
  // Cuisine Africaine
  { id: "ca1", name: "Riz au Gras", description: "Riz cuisiné à la sauce tomate, viande de bœuf", price: 2500, category: "Cuisine Africaine", labels: ["Populaire"], image: img("photo-1604329760661-e71dc83f8f26") },
  { id: "ca2", name: "Poulet Braisé", description: "Demi-poulet braisé à la togolaise, riz ou akoumé", price: 3e3, category: "Cuisine Africaine", labels: ["Populaire"], image: img("photo-1598103442097-8b74394b95c6") },
  { id: "ca3", name: "Brochettes de Bœuf", description: "4 brochettes marinées aux épices togolaises, sauce piment", price: 2e3, category: "Cuisine Africaine", image: img("photo-1529193591184-b1d58069ecdd") },
  { id: "ca4", name: "Akoumé & Sauce Gombo", description: "Akoumé de maïs, sauce gombo au poisson fumé", price: 2200, category: "Cuisine Africaine", image: img("photo-1567620832903-9fc6debc209f") },
  { id: "ca5", name: "Riz Blanc & Sauce Arachide", description: "Riz blanc, sauce d'arachide maison, poulet", price: 2500, category: "Cuisine Africaine", image: img("photo-1596797038530-2c107229654b") },
  { id: "ca6", name: "Fufu & Sauce Légumes", description: "Fufu d'igname, sauce légumes verts", price: 2e3, category: "Cuisine Africaine", labels: ["Veggie"], image: img("photo-1565557623262-b51c2513a641") },
  // Pâtisserie
  { id: "pa1", name: "Brownie Chocolat", description: "Brownie fondant maison", price: 800, category: "Pâtisserie", image: img("photo-1606313564200-e75d5e30476c") },
  { id: "pa2", name: "Crêpe Sucrée", description: "Crêpe, Nutella ou confiture", price: 600, category: "Pâtisserie", image: img("photo-1519676867240-f03562e64548") },
  { id: "pa3", name: "Gâteau du Jour", description: "Demandez au comptoir", price: 1200, category: "Pâtisserie", image: img("photo-1565958011703-44f9829ba187") },
  { id: "pa4", name: "Yaourt Glacé", description: "Nature ou aux fruits", price: 700, category: "Pâtisserie", image: img("photo-1488477181946-6428a0291777") },
  { id: "pa5", name: "Salade de Fruits", description: "Fruits frais de saison", price: 1e3, category: "Pâtisserie", labels: ["Veggie"], image: img("photo-1490474504059-bf2db5ab2348") },
  // Boissons
  { id: "bo1", name: "Milkshake", description: "Vanille, chocolat ou fraise", price: 1500, category: "Boissons", image: img("photo-1572490122747-3968b75cc699") },
  { id: "bo2", name: "Jus Naturels", description: "Bissap, gingembre, ananas", price: 800, category: "Boissons", image: img("photo-1546171753-97d7676e4602") },
  { id: "bo3", name: "Sodas", description: "Coca-Cola, Fanta, Sprite", price: 500, category: "Boissons", image: img("photo-1554866585-cd94860890b7") },
  { id: "bo4", name: "Eau Minérale", description: "Bouteille 50cl", price: 300, category: "Boissons", image: img("photo-1559839734-2b71ea197ec2") },
  // Box & Formules
  { id: "bx1", name: "Box Standard", description: "1 burger + frites + soda", price: 3500, category: "Box & Formules", labels: ["Populaire"], image: img("photo-1561758033-d89a9ad46330") },
  { id: "bx2", name: "Box Africaine", description: "Poulet braisé + riz au gras + jus naturel", price: 4e3, category: "Box & Formules", labels: ["Populaire"], image: img("photo-1604908176997-125f25cc6f3d") },
  { id: "bx3", name: "Box Family", description: "2 burgers + 2 frites + 2 sodas", price: 7e3, category: "Box & Formules", image: img("photo-1571091718767-18b5b1457add") },
  { id: "bx4", name: "Box Pâtisserie", description: "2 crêpes + 1 brownie + 1 milkshake", price: 3e3, category: "Box & Formules", image: img("photo-1488477181946-6428a0291777") }
];
const CATEGORIES = ["Fast Food", "Cuisine Africaine", "Pâtisserie", "Boissons", "Box & Formules"];
const BRANCHES = [
  { id: "avedji", name: "Avédji", address: "Quartier Avédji, Lomé", phone: "+22891903088", phoneDisplay: "+228 91 90 30 88" },
  { id: "gta", name: "GTA", address: "Zone GTA, Lomé", phone: "+22891963061", phoneDisplay: "+228 91 96 30 61" },
  { id: "akodessewa", name: "Akodésséwa", address: "Face Grand Moulin, zone Port", phone: "+22891903088", phoneDisplay: "+228 91 90 30 88" },
  { id: "aeroport", name: "Aéroport", address: "Proximité aéroport de Lomé", phone: "+22891903088", phoneDisplay: "+228 91 90 30 88" },
  { id: "assivito", name: "Assivito", address: "Immeuble Ramco, centre-ville", phone: "+22893168787", phoneDisplay: "+228 93 16 87 87" }
];
const formatFCFA = (n) => `${n.toLocaleString("fr-FR").replace(/,/g, " ")} FCFA`;
function Footer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "bg-primary-dark text-white mt-20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-display font-extrabold text-2xl flex items-center gap-1", children: [
          "Standard",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: "Food" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-accent ml-0.5 mb-2 inline-block" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-white/70 text-sm leading-relaxed", children: "Votre fusion de fast-food et de plats africains — dans un cadre chic, à Lomé." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-bold mb-4 text-gold", children: "Navigation" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "space-y-2 text-sm text-white/80", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "hover:text-gold", children: "Accueil" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "hover:text-gold", children: "Menu" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", className: "hover:text-gold", children: "À Propos" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/gallery", className: "hover:text-gold", children: "Galerie" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "hover:text-gold", children: "Nos Adresses" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserve", className: "hover:text-gold", children: "Réserver" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-display font-bold mb-4 text-gold", children: "Contact" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 mt-0.5 text-gold flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/80", children: BRANCHES.map((b) => b.name).join(" • ") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-gold" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "tel:+22891903088", className: "text-white/80 hover:text-gold", children: "+228 91 90 30 88" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-gold" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/80", children: "Ouvert jusqu'à tard" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-white/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " StandardFood. Tous droits réservés."
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#", className: "flex items-center gap-1 hover:text-gold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3" }),
          " Instagram"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#", className: "flex items-center gap-1 hover:text-gold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3" }),
          " Facebook"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: "#", className: "flex items-center gap-1 hover:text-gold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3" }),
          " TikTok"
        ] })
      ] })
    ] }) })
  ] });
}
function CartDrawer() {
  const { isOpen, setOpen, lines, inc, dec, remove, clear, total } = useCart();
  const [step, setStep] = reactExports.useState(1);
  const [mode, setMode] = reactExports.useState(null);
  const [branch, setBranch] = reactExports.useState(null);
  const [name, setName] = reactExports.useState("");
  const [arrival, setArrival] = reactExports.useState("");
  const [street, setStreet] = reactExports.useState("");
  const [landmark, setLandmark] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const close = () => {
    setOpen(false);
    setTimeout(() => {
      setStep(1);
    }, 300);
  };
  const buildMessage = () => {
    const head = `Nouvelle Commande - StandardFood ${branch?.name ?? ""}`;
    const sep = "---------------------------------";
    const items = lines.map((l) => `${l.item.name} x${l.qty} - ${l.item.price * l.qty} FCFA`).join("\n");
    const totalLine = `Total: ${total()} FCFA`;
    let body = "";
    if (mode === "sur-place") {
      body = `Mode: Sur Place (commande anticipee)
Adresse: StandardFood ${branch?.name}
Heure d'arrivee: ${arrival || "Non precisee"}
Nom: ${name}`;
    } else if (mode === "emporter") {
      body = `Mode: A emporter
Adresse: StandardFood ${branch?.name}
Heure de passage: ${arrival || "Non precisee"}
Nom: ${name}`;
    } else {
      body = `Mode: Livraison
Adresse de livraison: ${street}
Repere: ${landmark || "Aucun"}
Telephone: ${phone}
Nom: ${name}`;
    }
    return [head, sep, body, sep, items, sep, totalLine, sep].join("\n");
  };
  const sendWhatsApp = () => {
    if (!branch) return;
    const phoneNum = branch.phone.replace(/\D/g, "");
    const msg = encodeURIComponent(buildMessage());
    window.open(`https://wa.me/${phoneNum}?text=${msg}`, "_blank");
    clear();
    close();
  };
  const step3Ready = mode === "livraison" ? !!branch && !!name && !!street && !!phone : !!branch && !!name;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        onClick: close,
        className: "fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.aside,
      {
        initial: { x: "100%" },
        animate: { x: 0 },
        exit: { x: "100%" },
        transition: { type: "spring", stiffness: 300, damping: 30 },
        className: "fixed top-0 right-0 bottom-0 w-full sm:max-w-lg bg-background z-[70] flex flex-col shadow-2xl",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 border-b flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 font-display font-bold text-lg", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-5 h-5 text-primary" }),
              "Mon Panier"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: close, className: "p-2 hover:bg-muted rounded-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 flex gap-2", children: [1, 2, 3].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-1.5 flex-1 rounded-full transition ${step >= s ? "bg-primary" : "bg-muted"}`
            },
            s
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto p-4", children: lines.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "w-10 h-10 mx-auto mb-3 opacity-40" }),
            "Votre panier est vide"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
            step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -20 }, className: "space-y-3", children: lines.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 bg-card p-3 rounded-xl border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: l.item.image, alt: l.item.name, className: "w-16 h-16 rounded-lg object-cover" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-sm truncate", children: l.item.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => remove(l.item.id), className: "text-accent shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatFCFA(l.item.price) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-muted rounded-full", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => dec(l.item.id), className: "p-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold w-5 text-center", children: l.qty }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => inc(l.item.id), className: "p-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" }) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-gold", children: formatFCFA(l.item.price * l.qty) })
                ] })
              ] })
            ] }, l.item.id)) }, "s1"),
            step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.95 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl", children: "Comment souhaitez-vous votre commande ?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: "Choisissez votre mode de réception" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
                { id: "sur-place", icon: UtensilsCrossed, label: "Sur Place", sub: "Mangez dans le restaurant — commandez à l'avance, évitez la queue", badge: "Evitez la queue", badgeColor: "bg-primary/15 text-primary" },
                { id: "emporter", icon: ShoppingBag, label: "À Emporter", sub: "Récupérez votre commande prête au comptoir — sans attendre", badge: "Prêt à récupérer", badgeColor: "bg-gold/20 text-foreground" },
                { id: "livraison", icon: Truck, label: "Livraison", sub: "Recevez votre commande directement chez vous", badge: "À domicile", badgeColor: "bg-accent/15 text-accent" }
              ].map((opt) => {
                const Icon = opt.icon;
                const selected = mode === opt.id;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    onClick: () => setMode(opt.id),
                    className: `relative w-full text-left p-4 rounded-2xl border-2 transition flex gap-3 items-start ${selected ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 bg-card"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `w-11 h-11 rounded-xl flex items-center justify-center ${selected ? "bg-primary text-white" : "bg-muted"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold", children: opt.label }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: opt.sub }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `inline-block mt-2 px-2 py-0.5 rounded-full text-[10px] font-semibold ${opt.badgeColor}`, children: opt.badge })
                      ] }),
                      selected && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-5 h-5 text-primary absolute top-3 right-3" })
                    ]
                  },
                  opt.id
                );
              }) })
            ] }, "s2"),
            step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: { opacity: 0, x: 20 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -20 }, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-xl flex items-center gap-2", children: [
                  mode === "livraison" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-5 h-5 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-primary" }),
                  mode === "livraison" ? "Votre adresse de livraison" : "Dans quel restaurant ?"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: mode === "livraison" ? "Choisissez la cuisine qui traitera votre commande" : "Choisissez l'adresse la plus proche" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-2", children: BRANCHES.map((b) => {
                const sel = branch?.id === b.id;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    onClick: () => setBranch(b),
                    className: `relative text-left p-3 rounded-xl border-2 transition ${sel ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 bg-card"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "font-bold flex items-center gap-1.5 text-sm", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 text-primary" }),
                        b.name
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: b.address }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1 mt-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3 h-3" }),
                        b.phoneDisplay
                      ] }),
                      sel && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-primary absolute top-2 right-2" })
                    ]
                  },
                  b.id
                );
              }) }),
              mode === "livraison" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldIcon, { icon: MapPin, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: street, onChange: (e) => setStreet(e.target.value), placeholder: "Rue / Quartier", className: "field" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldIcon, { icon: MapPin, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: landmark, onChange: (e) => setLandmark(e.target.value), placeholder: "Repère (facultatif)", className: "field" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldIcon, { icon: Phone, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: phone, onChange: (e) => setPhone(e.target.value), placeholder: "Téléphone", className: "field" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FieldIcon, { icon: User, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: name, onChange: (e) => setName(e.target.value), placeholder: "Votre prénom", className: "field" }) }),
              mode !== "livraison" && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldIcon, { icon: Clock, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: arrival, onChange: (e) => setArrival(e.target.value), placeholder: mode === "sur-place" ? "Heure d'arrivée prévue (facultatif)" : "Heure de passage prévue (facultatif)", className: "field" }) })
            ] }, "s3")
          ] }) }),
          lines.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t p-4 space-y-3 bg-card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-display font-bold text-lg", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: formatFCFA(total()) })
            ] }),
            step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStep(2), className: "w-full bg-primary text-primary-foreground rounded-full py-3 font-semibold hover:bg-primary-dark", children: "Valider et continuer" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: clear, className: "w-full text-accent text-xs flex items-center justify-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3 h-3" }),
                " Vider le panier"
              ] })
            ] }),
            step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStep(1), className: "px-4 py-3 rounded-full border font-semibold", children: "Retour" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  disabled: !mode,
                  onClick: () => setStep(3),
                  className: "flex-1 bg-primary text-primary-foreground rounded-full py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-dark",
                  children: "Suivant"
                }
              )
            ] }),
            step === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setStep(2), className: "px-4 py-3 rounded-full border font-semibold", children: "Retour" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  disabled: !step3Ready,
                  onClick: sendWhatsApp,
                  className: "flex-1 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-full py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-dark",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                    " Commander sur WhatsApp"
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] }) });
}
function FieldIcon({ icon: Icon, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 bg-card border rounded-xl px-3 has-[input:focus]:border-primary", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-muted-foreground" }),
    children,
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `.field { outline: none; background: transparent; padding: 0.75rem 0; flex: 1; font-size: 0.875rem; width: 100%; }` })
  ] });
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-display font-extrabold text-primary", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold", children: "Page introuvable" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Cette page n'existe pas ou a été déplacée." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "mt-6 inline-flex bg-primary text-primary-foreground px-5 py-2.5 rounded-full font-semibold", children: "Retour à l'accueil" })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold", children: "Une erreur est survenue" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Veuillez réessayer." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        onClick: () => {
          router2.invalidate();
          reset();
        },
        className: "mt-6 bg-primary text-primary-foreground px-5 py-2.5 rounded-full font-semibold",
        children: "Réessayer"
      }
    )
  ] }) });
}
const Route$9 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "StandardFood — Fast-food & cuisine africaine à Lomé" },
      { name: "description", content: "Fusion de fast-food et de plats africains dans un cadre chic. 5 adresses à Lomé." },
      { name: "theme-color", content: "#1A7A2F" },
      { property: "og:title", content: "StandardFood" },
      { property: "og:description", content: "Fusion fast-food & cuisine africaine à Lomé" },
      { property: "og:type", content: "website" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Poppins:wght@700;800&family=Inter:wght@400;500;600&family=Montserrat:wght@900&display=swap" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "fr", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$9.useRouteContext();
  const { pathname } = useRouterState({ select: (s) => s.location });
  const standalone = pathname.startsWith("/table/") || pathname === "/reception" || pathname === "/admin";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
    !standalone && /* @__PURE__ */ jsxRuntimeExports.jsx(Navbar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: standalone ? "" : "min-h-screen", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) }, pathname) }),
    !standalone && /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    !standalone && /* @__PURE__ */ jsxRuntimeExports.jsx(CartDrawer, {})
  ] });
}
const $$splitComponentImporter$8 = () => import("./reserve-41scScVw.mjs");
const Route$8 = createFileRoute("/reserve")({
  head: () => ({
    meta: [{
      title: "Réserver — StandardFood"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./reception-oDDD0q_r.mjs");
const Route$7 = createFileRoute("/reception")({
  head: () => ({
    meta: [{
      title: "Réception — StandardFood"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./menu-CM3AKXqm.mjs");
const Route$6 = createFileRoute("/menu")({
  head: () => ({
    meta: [{
      title: "Menu — StandardFood"
    }, {
      name: "description",
      content: "Découvrez tout notre menu : fast food, cuisine africaine, pâtisserie."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./gallery-BURDwR5H.mjs");
const Route$5 = createFileRoute("/gallery")({
  head: () => ({
    meta: [{
      title: "Galerie — StandardFood"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./contact-CuXh9H_b.mjs");
const Route$4 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Nos Adresses — StandardFood"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./admin-PQsQAtNf.mjs");
const Route$3 = createFileRoute("/admin")({
  head: () => ({
    meta: [{
      title: "Admin — StandardFood"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./about-DSboeYSL.mjs");
const Route$2 = createFileRoute("/about")({
  head: () => ({
    meta: [{
      title: "À Propos — StandardFood"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./index-DYwvz0Cz.mjs");
const Route$1 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "StandardFood — Accueil"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./table._tableNumber-ByzBkKjv.mjs");
const Route = createFileRoute("/table/$tableNumber")({
  head: () => ({
    meta: [{
      title: "Commander à table — StandardFood"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ReserveRoute = Route$8.update({
  id: "/reserve",
  path: "/reserve",
  getParentRoute: () => Route$9
});
const ReceptionRoute = Route$7.update({
  id: "/reception",
  path: "/reception",
  getParentRoute: () => Route$9
});
const MenuRoute = Route$6.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => Route$9
});
const GalleryRoute = Route$5.update({
  id: "/gallery",
  path: "/gallery",
  getParentRoute: () => Route$9
});
const ContactRoute = Route$4.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$9
});
const AdminRoute = Route$3.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$9
});
const AboutRoute = Route$2.update({
  id: "/about",
  path: "/about",
  getParentRoute: () => Route$9
});
const IndexRoute = Route$1.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$9
});
const TableTableNumberRoute = Route.update({
  id: "/table/$tableNumber",
  path: "/table/$tableNumber",
  getParentRoute: () => Route$9
});
const rootRouteChildren = {
  IndexRoute,
  AboutRoute,
  AdminRoute,
  ContactRoute,
  GalleryRoute,
  MenuRoute,
  ReceptionRoute,
  ReserveRoute,
  TableTableNumberRoute
};
const routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  BRANCHES as B,
  CATEGORIES as C,
  MENU as M,
  Route as R,
  formatFCFA as f,
  router as r,
  useCart as u
};
