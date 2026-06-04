import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { B as BRANCHES } from "./router-Byhh7QpW.mjs";
import { a as MapPin, P as Phone, C as Clock, l as Send } from "../_libs/lucide-react.mjs";
import "../_libs/framer-motion.mjs";
import "../_libs/motion-dom.mjs";
import "../_libs/motion-utils.mjs";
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
function Contact() {
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    message: ""
  });
  const send = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(`Message via le site - StandardFood
---------------------------------
Nom: ${form.name}
Email: ${form.email}
---------------------------------
${form.message}
---------------------------------`);
    window.open(`https://wa.me/22891903088?text=${msg}`, "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[50vh] flex items-end pt-16 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=2000&q=80", alt: "Contact StandardFood", className: "absolute inset-0 w-full h-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-primary-dark to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-7xl mx-auto px-6 pb-10 text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-extrabold text-5xl md:text-6xl", children: "Nos Adresses" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-white/85", children: "Retrouvez-nous dans 5 endroits à Lomé." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-7xl mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: BRANCHES.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card p-6 rounded-2xl border hover:border-primary hover:shadow-[var(--shadow-glow)] transition", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 font-display font-bold text-xl text-primary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5" }),
        b.name
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-3 flex items-start gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 mt-0.5 text-gold" }),
        b.address
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: `tel:${b.phone}`, className: "text-sm mt-2 flex items-center gap-2 hover:text-primary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-gold" }),
        b.phoneDisplay
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-2 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-gold" }),
        "Ouvert jusqu'à tard"
      ] })
    ] }, b.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-6 pb-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto rounded-3xl overflow-hidden border shadow-[var(--shadow-card)]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("iframe", { title: "Lomé, Togo", src: "https://www.openstreetmap.org/export/embed.html?bbox=1.18%2C6.10%2C1.27%2C6.18&layer=mapnik&marker=6.1375%2C1.2123", className: "w-full h-96", loading: "lazy" }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "px-6 pb-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto bg-card border rounded-3xl p-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-extrabold text-2xl text-primary", children: "Envoyez-nous un message" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Nous répondons rapidement via WhatsApp." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: send, className: "mt-6 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, value: form.name, onChange: (e) => setForm({
          ...form,
          name: e.target.value
        }), placeholder: "Votre nom", className: "w-full border rounded-xl px-4 py-3 bg-background focus:border-primary outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "email", value: form.email, onChange: (e) => setForm({
          ...form,
          email: e.target.value
        }), placeholder: "Votre email", className: "w-full border rounded-xl px-4 py-3 bg-background focus:border-primary outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { required: true, value: form.message, onChange: (e) => setForm({
          ...form,
          message: e.target.value
        }), placeholder: "Votre message", rows: 5, className: "w-full border rounded-xl px-4 py-3 bg-background focus:border-primary outline-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "w-full inline-flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-full font-semibold hover:bg-primary-dark", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" }),
          " Envoyer"
        ] })
      ] })
    ] }) })
  ] });
}
export {
  Contact as component
};
