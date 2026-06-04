import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Shield, Tag, Users, MapPin, Phone, Clock } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { BRANCHES } from "@/data/menu";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "À Propos — StandardFood" }] }),
  component: About,
});

function About() {
  return (
    <PageTransition>
      <section className="relative h-[60vh] flex items-end pt-16 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=2000&q=80" alt="Équipe StandardFood" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12 text-white">
          <h1 className="font-display font-extrabold text-5xl md:text-6xl">Notre Histoire</h1>
          <p className="mt-3 text-white/85 max-w-xl">Une passion pour mêler fast-food et saveurs africaines.</p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-accent font-semibold uppercase tracking-widest text-sm">À propos</span>
          <h2 className="font-display font-extrabold text-4xl text-primary mt-2">Né à Lomé, pour Lomé</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Tout a commencé avec une idée simple : offrir aux Loméens un endroit où savourer aussi bien un burger croustillant qu'un plat traditionnel togolais, sans compromis sur la qualité ni sur le prix. Aujourd'hui, StandardFood compte 5 adresses à travers la capitale et continue de grandir avec sa communauté.
          </p>
        </div>

        <div className="max-w-5xl mx-auto mt-16 grid grid-cols-3 gap-6">
          {[
            { n: "5", l: "Adresses" },
            { n: "1000+", l: "Clients par jour" },
            { n: "Tard", l: "Ouvert jusqu'à" },
          ].map((s) => (
            <motion.div key={s.l} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="text-center bg-card border rounded-2xl p-6">
              <div className="font-display font-extrabold text-4xl md:text-5xl text-primary">{s.n}</div>
              <div className="text-xs uppercase text-muted-foreground tracking-wider mt-2">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-16 px-6 bg-primary/[0.04]">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-center text-primary">Nos Valeurs</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              { i: Shield, t: "Qualité", d: "Des ingrédients frais sélectionnés chaque jour." },
              { i: Tag, t: "Accessibilité", d: "Des prix justes pour tous les budgets." },
              { i: Users, t: "Convivialité", d: "Un cadre chic, chaleureux et social." },
            ].map((v) => {
              const Icon = v.i;
              return (
                <motion.div key={v.t} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-card p-7 rounded-2xl border text-center hover:border-primary transition">
                  <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl mx-auto flex items-center justify-center"><Icon className="w-7 h-7" /></div>
                  <h3 className="mt-4 font-display font-bold text-xl">{v.t}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{v.d}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-center text-primary mb-10">Nos Adresses</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BRANCHES.map((b) => (
              <div key={b.id} className="bg-card p-6 rounded-2xl border hover:border-primary transition">
                <div className="flex items-center gap-2 font-display font-bold text-lg text-primary"><MapPin className="w-5 h-5" />{b.name}</div>
                <p className="text-sm text-muted-foreground mt-2 flex items-start gap-2"><MapPin className="w-3.5 h-3.5 mt-0.5 text-gold" />{b.address}</p>
                <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gold" />{b.phoneDisplay}</p>
                <p className="text-sm text-muted-foreground mt-1 flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-gold" />Ouvert jusqu'à tard</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
