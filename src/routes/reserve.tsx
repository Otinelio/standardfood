import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Calendar, Clock, Users, MessageCircle, MapPin, User, Phone } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { BRANCHES } from "@/data/menu";

export const Route = createFileRoute("/reserve")({
  head: () => ({ meta: [{ title: "Réserver — StandardFood" }] }),
  component: Reserve,
});

function Reserve() {
  const [f, setF] = useState({
    name: "", phone: "", branch: BRANCHES[0].name, date: "", time: "", guests: "2", notes: "",
  });
  const upd = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      [
        "RESERVATION DE TABLE - StandardFood",
        "---------------------------------",
        `Nom: ${f.name}`,
        `Telephone: ${f.phone}`,
        `Adresse: ${f.branch}`,
        `Date: ${f.date}`,
        `Heure: ${f.time}`,
        `Personnes: ${f.guests}`,
        `Remarques: ${f.notes || "Aucune"}`,
        "---------------------------------",
      ].join("\n"),
    );
    window.open(`https://wa.me/22891903088?text=${msg}`, "_blank");
  };

  return (
    <PageTransition>
      <section className="relative h-[50vh] flex items-end pt-16 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=2000&q=80" alt="Réserver" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-10 text-white">
          <h1 className="font-display font-extrabold text-5xl md:text-6xl">Réserver une table</h1>
          <p className="mt-2 text-white/85">Quelques détails et c'est réglé.</p>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-6 py-16">
        <form onSubmit={submit} className="bg-card border rounded-3xl p-8 space-y-4 shadow-[var(--shadow-card)]">
          <Field icon={User}><input required placeholder="Votre nom" value={f.name} onChange={upd("name")} className="field" /></Field>
          <Field icon={Phone}><input required placeholder="Téléphone" value={f.phone} onChange={upd("phone")} className="field" /></Field>
          <Field icon={MapPin}>
            <select value={f.branch} onChange={upd("branch")} className="field bg-transparent">
              {BRANCHES.map((b) => <option key={b.id}>{b.name}</option>)}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field icon={Calendar}><input required type="date" value={f.date} onChange={upd("date")} className="field" /></Field>
            <Field icon={Clock}><input required type="time" value={f.time} onChange={upd("time")} className="field" /></Field>
          </div>
          <Field icon={Users}>
            <input required type="number" min="1" max="20" value={f.guests} onChange={upd("guests")} className="field" />
          </Field>
          <textarea placeholder="Remarques (facultatif)" rows={3} value={f.notes} onChange={upd("notes")} className="w-full border rounded-xl px-4 py-3 bg-background focus:border-primary outline-none text-sm" />

          <button className="w-full inline-flex items-center justify-center gap-2 bg-primary text-white py-3.5 rounded-full font-semibold hover:bg-primary-dark">
            <MessageCircle className="w-4 h-4" /> Réserver via WhatsApp
          </button>
        </form>
      </section>
    </PageTransition>
  );
}

function Field({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <label className="flex items-center gap-2 bg-background border rounded-xl px-3 has-[input:focus]:border-primary has-[select:focus]:border-primary">
      <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
      {children}
      <style>{`.field { outline: none; background: transparent; padding: 0.85rem 0; flex: 1; font-size: 0.9rem; width: 100%; }`}</style>
    </label>
  );
}
