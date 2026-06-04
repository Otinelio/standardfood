import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Clock, Send } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { BRANCHES } from "@/data/menu";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Nos Adresses — StandardFood" }] }),
  component: Contact,
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Message via le site - StandardFood\n---------------------------------\nNom: ${form.name}\nEmail: ${form.email}\n---------------------------------\n${form.message}\n---------------------------------`,
    );
    window.open(`https://wa.me/22891903088?text=${msg}`, "_blank");
  };

  return (
    <PageTransition>
      <section className="relative h-[50vh] flex items-end pt-16 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=2000&q=80" alt="Contact StandardFood" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-10 text-white">
          <h1 className="font-display font-extrabold text-5xl md:text-6xl">Nos Adresses</h1>
          <p className="mt-2 text-white/85">Retrouvez-nous dans 5 endroits à Lomé.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {BRANCHES.map((b) => (
          <div key={b.id} className="bg-card p-6 rounded-2xl border hover:border-primary hover:shadow-[var(--shadow-glow)] transition">
            <div className="flex items-center gap-2 font-display font-bold text-xl text-primary"><MapPin className="w-5 h-5" />{b.name}</div>
            <p className="text-sm text-muted-foreground mt-3 flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 text-gold" />{b.address}</p>
            <a href={`tel:${b.phone}`} className="text-sm mt-2 flex items-center gap-2 hover:text-primary"><Phone className="w-4 h-4 text-gold" />{b.phoneDisplay}</a>
            <p className="text-sm text-muted-foreground mt-2 flex items-center gap-2"><Clock className="w-4 h-4 text-gold" />Ouvert jusqu'à tard</p>
          </div>
        ))}
      </section>

      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden border shadow-[var(--shadow-card)]">
          <iframe
            title="Lomé, Togo"
            src="https://www.openstreetmap.org/export/embed.html?bbox=1.18%2C6.10%2C1.27%2C6.18&layer=mapnik&marker=6.1375%2C1.2123"
            className="w-full h-96"
            loading="lazy"
          />
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-2xl mx-auto bg-card border rounded-3xl p-8">
          <h2 className="font-display font-extrabold text-2xl text-primary">Envoyez-nous un message</h2>
          <p className="text-sm text-muted-foreground mt-1">Nous répondons rapidement via WhatsApp.</p>
          <form onSubmit={send} className="mt-6 space-y-4">
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Votre nom" className="w-full border rounded-xl px-4 py-3 bg-background focus:border-primary outline-none" />
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Votre email" className="w-full border rounded-xl px-4 py-3 bg-background focus:border-primary outline-none" />
            <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Votre message" rows={5} className="w-full border rounded-xl px-4 py-3 bg-background focus:border-primary outline-none" />
            <button className="w-full inline-flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-full font-semibold hover:bg-primary-dark">
              <Send className="w-4 h-4" /> Envoyer
            </button>
          </form>
        </div>
      </section>
    </PageTransition>
  );
}
