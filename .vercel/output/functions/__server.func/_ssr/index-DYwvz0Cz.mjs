import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { u as useCart, f as formatFCFA, B as BRANCHES, M as MENU } from "./router-Byhh7QpW.mjs";
import { m as motion } from "../_libs/framer-motion.mjs";
import { h as MessageCircle, o as ChevronDown, U as UtensilsCrossed, Z as Zap, p as Coffee, e as Truck, c as Plus, q as Star, a as MapPin, P as Phone } from "../_libs/lucide-react.mjs";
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
const featured = MENU.filter((m) => m.labels?.includes("Populaire")).slice(0, 6);
const testimonials = [{
  name: "Kossi A.",
  text: "Le meilleur burger de Lomé, sans hésiter. Et le service est top !",
  date: "il y a 2 jours"
}, {
  name: "Adjoa M.",
  text: "Riz au gras absolument délicieux, comme à la maison mais en mieux.",
  date: "il y a 1 semaine"
}, {
  name: "Yves D.",
  text: "Cadre chic, prix abordables. Mon spot pour les déjeuners pro.",
  date: "il y a 3 semaines"
}, {
  name: "Fatim K.",
  text: "Les box family sont parfaites pour le week-end avec les enfants.",
  date: "il y a 1 mois"
}];
function Home() {
  const [tIdx, setTIdx] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const t = setInterval(() => setTIdx((i) => (i + 1) % testimonials.length), 4e3);
    return () => clearInterval(t);
  }, []);
  const add = useCart((s) => s.add);
  const waMsg = encodeURIComponent("Bonjour StandardFood, je souhaite commander.");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-[100svh] flex items-center justify-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=2000&q=80", alt: "StandardFood fusion fast-food et cuisine africaine", className: "absolute inset-0 w-full h-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/70 to-primary-dark/30" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, animate: {
        opacity: 1,
        y: 0
      }, transition: {
        duration: 0.8
      }, className: "relative z-10 text-center px-6 max-w-4xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full border border-white/20 font-medium", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-green-400 pulse-dot" }),
          "Ouvert maintenant"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-6 text-hero text-5xl sm:text-6xl md:text-7xl text-white leading-[1.05] tracking-tight", children: [
          "Bienvenue chez",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gold", children: "StandardFood" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-white/90 text-base md:text-lg max-w-2xl mx-auto font-medium", children: "Fast-food, cuisine africaine & pâtisserie — à Lomé depuis des années" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3 justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "bg-primary hover:bg-primary-dark text-primary-foreground px-7 py-3.5 rounded-full font-semibold shadow-[var(--shadow-glow)] transition", children: "Voir le Menu" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `https://wa.me/22891903088?text=${waMsg}`, target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-primary-dark px-7 py-3.5 rounded-full font-semibold transition", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
            " Commander sur WhatsApp"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { animate: {
        y: [0, 10, 0]
      }, transition: {
        duration: 2,
        repeat: Infinity
      }, className: "absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-7 h-7" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-6 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5", children: [{
      icon: UtensilsCrossed,
      title: "Cuisine Africaine",
      sub: "Riz au gras, poulet braisé, brochettes"
    }, {
      icon: Zap,
      title: "Fast Food",
      sub: "Burgers, pizzas, nuggets, wings"
    }, {
      icon: Coffee,
      title: "Pâtisserie",
      sub: "Brownies, crêpes, gâteaux, milkshakes"
    }, {
      icon: Truck,
      title: "Livraison & Emporter",
      sub: "Commandez et recevez chez vous"
    }].map((c, i) => {
      const Icon = c.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        delay: i * 0.1
      }, whileHover: {
        y: -6
      }, className: "group bg-card border-t-4 border-primary rounded-2xl p-6 shadow-[var(--shadow-card)] hover:bg-primary hover:text-white transition-all duration-300 cursor-default", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-9 h-9 text-primary group-hover:text-white transition" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display font-bold text-lg", children: c.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm opacity-80", children: c.sub })
      ] }, c.title);
    }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        y: 20
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, className: "text-center mb-12", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold text-sm uppercase tracking-widest", children: "Menu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-extrabold text-4xl md:text-5xl text-primary mt-2", children: "Nos Incontournables" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6", children: featured.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.article, { initial: {
        opacity: 0,
        y: 30
      }, whileInView: {
        opacity: 1,
        y: 0
      }, viewport: {
        once: true
      }, transition: {
        delay: i * 0.05
      }, whileHover: {
        y: -4
      }, className: "bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-56 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: m.image, alt: m.name, loading: "lazy", className: "w-full h-full object-cover hover:scale-110 transition duration-500" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-3 right-3 bg-accent text-white px-3 py-1 rounded-full text-xs font-bold uppercase", children: "Populaire" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg", children: m.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: m.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-gold/15 text-foreground font-bold px-3 py-1 rounded-full text-sm", children: formatFCFA(m.price) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => add(m), className: "inline-flex items-center gap-1 bg-primary text-white px-4 py-2 rounded-full text-xs font-semibold hover:bg-primary-dark", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5" }),
              " Ajouter au panier"
            ] })
          ] })
        ] })
      ] }, m.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "inline-flex bg-primary hover:bg-primary-dark text-white px-7 py-3 rounded-full font-semibold", children: "Voir tout le menu" }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-6 bg-primary/[0.04]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { initial: {
        opacity: 0,
        x: -30
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80", alt: "Intérieur StandardFood", className: "rounded-3xl shadow-[var(--shadow-glow)] w-full" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
        opacity: 0,
        x: 30
      }, whileInView: {
        opacity: 1,
        x: 0
      }, viewport: {
        once: true
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold text-sm uppercase tracking-widest", children: "Notre Histoire" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-extrabold text-4xl text-primary mt-2", children: "L'Histoire StandardFood" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-muted-foreground leading-relaxed", children: "StandardFood, c'est votre fusion de fast-food et de plats africains à petit prix, dans un cadre chic. Présents dans 5 adresses à Lomé, nous accueillons étudiants, familles et professionnels tous les jours." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4 mt-8", children: [{
          n: "5",
          l: "Adresses"
        }, {
          n: "10+",
          l: "Années"
        }, {
          n: "1000+",
          l: "Plats / jour"
        }].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(Counter, { n: s.n, l: s.l }, s.l)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/about", className: "mt-8 inline-flex text-primary font-semibold hover:underline", children: "En Savoir Plus →" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-semibold text-sm uppercase tracking-widest", children: "Avis" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-extrabold text-4xl text-primary mt-2 mb-10", children: "Ils nous aiment" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-[#EEF6EE] rounded-3xl p-8 md:p-12 min-h-[200px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
          opacity: 0,
          x: 20
        }, animate: {
          opacity: 1,
          x: 0
        }, transition: {
          duration: 0.4
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-1 mb-4", children: [...Array(5)].map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-5 h-5 fill-[#FFB800] text-[#FFB800]" }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg italic text-foreground/90", children: [
            '"',
            testimonials[tIdx].text,
            '"'
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 font-display font-bold text-primary", children: [
            "— ",
            testimonials[tIdx].name
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: testimonials[tIdx].date })
        ] }, tIdx),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-2 mt-6", children: testimonials.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => setTIdx(i), className: `w-2 h-2 rounded-full transition ${i === tIdx ? "bg-primary w-6" : "bg-primary/30"}` }, i)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 px-6 bg-primary-dark text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-extrabold text-3xl text-center mb-10", children: "Nos Adresses" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-5 gap-4", children: BRANCHES.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10 hover:bg-white/10 transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-gold font-display font-bold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4" }),
          b.name
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/70 mt-1", children: b.address }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `tel:${b.phone}`, className: "mt-3 inline-flex items-center gap-1 text-xs text-white/90 hover:text-gold", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3 h-3" }),
          " Appeler"
        ] })
      ] }, b.id)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-6 bg-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto text-center text-white", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-extrabold text-4xl md:text-5xl", children: "Prêt à commander ?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-white/85", children: "Choisissez votre formule et passez commande en quelques secondes." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3 justify-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `https://wa.me/22891903088?text=${waMsg}`, target: "_blank", rel: "noopener noreferrer", className: "inline-flex items-center gap-2 bg-white text-primary px-7 py-3 rounded-full font-semibold hover:bg-gold transition", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
          " Commander via WhatsApp"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reserve", className: "bg-accent text-white px-7 py-3 rounded-full font-semibold hover:bg-accent/90", children: "Réserver une table" })
      ] })
    ] }) })
  ] });
}
function Counter({
  n,
  l
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { initial: {
    opacity: 0,
    scale: 0.8
  }, whileInView: {
    opacity: 1,
    scale: 1
  }, viewport: {
    once: true
  }, className: "text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-extrabold text-3xl text-primary", children: n }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase text-muted-foreground tracking-wider mt-1", children: l })
  ] });
}
export {
  Home as component
};
