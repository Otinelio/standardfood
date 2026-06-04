import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { P as PageTransition } from "./PageTransition-CFzqSL7o.mjs";
import { B as BRANCHES } from "./router-Byhh7QpW.mjs";
import { g as User, P as Phone, a as MapPin, i as Calendar, C as Clock, j as Users, h as MessageCircle } from "../_libs/lucide-react.mjs";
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
function Reserve() {
  const [f, setF] = reactExports.useState({
    name: "",
    phone: "",
    branch: BRANCHES[0].name,
    date: "",
    time: "",
    guests: "2",
    notes: ""
  });
  const upd = (k) => (e) => setF({
    ...f,
    [k]: e.target.value
  });
  const submit = (e) => {
    e.preventDefault();
    const msg = encodeURIComponent(["RESERVATION DE TABLE - StandardFood", "---------------------------------", `Nom: ${f.name}`, `Telephone: ${f.phone}`, `Adresse: ${f.branch}`, `Date: ${f.date}`, `Heure: ${f.time}`, `Personnes: ${f.guests}`, `Remarques: ${f.notes || "Aucune"}`, "---------------------------------"].join("\n"));
    window.open(`https://wa.me/22891903088?text=${msg}`, "_blank");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(PageTransition, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[50vh] flex items-end pt-16 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80", alt: "Réserver", className: "absolute inset-0 w-full h-full object-cover" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-primary-dark to-transparent" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 max-w-7xl mx-auto px-6 pb-10 text-white", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-extrabold text-5xl md:text-6xl", children: "Réserver une table" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-white/85", children: "Quelques détails et c'est réglé." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-2xl mx-auto px-6 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, className: "bg-card border rounded-3xl p-8 space-y-4 shadow-[var(--shadow-card)]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { icon: User, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, placeholder: "Votre nom", value: f.name, onChange: upd("name"), className: "field" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { icon: Phone, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, placeholder: "Téléphone", value: f.phone, onChange: upd("phone"), className: "field" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { icon: MapPin, children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: f.branch, onChange: upd("branch"), className: "field bg-transparent", children: BRANCHES.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: b.name }, b.id)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { icon: Calendar, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "date", value: f.date, onChange: upd("date"), className: "field" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { icon: Clock, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "time", value: f.time, onChange: upd("time"), className: "field" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Field, { icon: Users, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { required: true, type: "number", min: "1", max: "20", value: f.guests, onChange: upd("guests"), className: "field" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { placeholder: "Remarques (facultatif)", rows: 3, value: f.notes, onChange: upd("notes"), className: "w-full border rounded-xl px-4 py-3 bg-background focus:border-primary outline-none text-sm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "w-full inline-flex items-center justify-center gap-2 bg-primary text-white py-3.5 rounded-full font-semibold hover:bg-primary-dark", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
        " Réserver via WhatsApp"
      ] })
    ] }) })
  ] });
}
function Field({
  icon: Icon,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 bg-background border rounded-xl px-3 has-[input:focus]:border-primary has-[select:focus]:border-primary", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 text-muted-foreground shrink-0" }),
    children,
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `.field { outline: none; background: transparent; padding: 0.85rem 0; flex: 1; font-size: 0.9rem; width: 100%; }` })
  ] });
}
export {
  Reserve as component
};
