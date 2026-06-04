import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ChevronDown, UtensilsCrossed, Zap, Coffee, Truck, MessageCircle,
  MapPin, Phone, Star, Plus,
} from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { MENU, BRANCHES, formatFCFA } from "@/data/menu";
import { useCart } from "@/store/cartStore";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "StandardFood — Accueil" }] }),
  component: Home,
});

const featured = MENU.filter((m) => m.labels?.includes("Populaire")).slice(0, 6);

const testimonials = [
  { name: "Kossi A.", text: "Le meilleur burger de Lomé, sans hésiter. Et le service est top !", date: "il y a 2 jours" },
  { name: "Adjoa M.", text: "Riz au gras absolument délicieux, comme à la maison mais en mieux.", date: "il y a 1 semaine" },
  { name: "Yves D.", text: "Cadre chic, prix abordables. Mon spot pour les déjeuners pro.", date: "il y a 3 semaines" },
  { name: "Fatim K.", text: "Les box family sont parfaites pour le week-end avec les enfants.", date: "il y a 1 mois" },
];

function Home() {
  const [tIdx, setTIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTIdx((i) => (i + 1) % testimonials.length), 4000);
    return () => clearInterval(t);
  }, []);

  const add = useCart((s) => s.add);
  const waMsg = encodeURIComponent("Bonjour StandardFood, je souhaite commander.");

  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=2000&q=80"
          alt="StandardFood fusion fast-food et cuisine africaine"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/70 to-primary-dark/30" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full border border-white/20 font-medium">
            <span className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
            Ouvert maintenant
          </span>
          <h1 className="mt-6 text-hero text-5xl sm:text-6xl md:text-7xl text-white leading-[1.05] tracking-tight">
            Bienvenue chez<br />
            <span className="text-gold">StandardFood</span>
          </h1>
          <p className="mt-5 text-white/90 text-base md:text-lg max-w-2xl mx-auto font-medium">
            Fast-food, cuisine africaine & pâtisserie — à Lomé depuis des années
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link
              to="/menu"
              className="bg-primary hover:bg-primary-dark text-primary-foreground px-7 py-3.5 rounded-full font-semibold shadow-[var(--shadow-glow)] transition"
            >
              Voir le Menu
            </Link>
            <a
              href={`https://wa.me/22891903088?text=${waMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-primary-dark px-7 py-3.5 rounded-full font-semibold transition"
            >
              <MessageCircle className="w-4 h-4" /> Commander sur WhatsApp
            </a>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 z-10"
        >
          <ChevronDown className="w-7 h-7" />
        </motion.div>
      </section>

      {/* SPECIALTIES */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: UtensilsCrossed, title: "Cuisine Africaine", sub: "Riz au gras, poulet braisé, brochettes" },
            { icon: Zap, title: "Fast Food", sub: "Burgers, pizzas, nuggets, wings" },
            { icon: Coffee, title: "Pâtisserie", sub: "Brownies, crêpes, gâteaux, milkshakes" },
            { icon: Truck, title: "Livraison & Emporter", sub: "Commandez et recevez chez vous" },
          ].map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group bg-card border-t-4 border-primary rounded-2xl p-6 shadow-[var(--shadow-card)] hover:bg-primary hover:text-white transition-all duration-300 cursor-default"
              >
                <Icon className="w-9 h-9 text-primary group-hover:text-white transition" />
                <h3 className="mt-4 font-display font-bold text-lg">{c.title}</h3>
                <p className="mt-1 text-sm opacity-80">{c.sub}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* MENU PREVIEW */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">Menu</span>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl text-primary mt-2">Nos Incontournables</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((m, i) => (
              <motion.article
                key={m.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)]"
              >
                <div className="relative h-56 overflow-hidden">
                  <img src={m.image} alt={m.name} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition duration-500" />
                  <span className="absolute top-3 right-3 bg-accent text-white px-3 py-1 rounded-full text-xs font-bold uppercase">Populaire</span>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-bold text-lg">{m.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{m.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="bg-gold/15 text-foreground font-bold px-3 py-1 rounded-full text-sm">{formatFCFA(m.price)}</span>
                    <button onClick={() => add(m)} className="inline-flex items-center gap-1 bg-primary text-white px-4 py-2 rounded-full text-xs font-semibold hover:bg-primary-dark">
                      <Plus className="w-3.5 h-3.5" /> Ajouter au panier
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/menu" className="inline-flex bg-primary hover:bg-primary-dark text-white px-7 py-3 rounded-full font-semibold">
              Voir tout le menu
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-20 px-6 bg-primary/[0.04]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80" alt="Intérieur StandardFood" className="rounded-3xl shadow-[var(--shadow-glow)] w-full" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="text-accent font-semibold text-sm uppercase tracking-widest">Notre Histoire</span>
            <h2 className="font-display font-extrabold text-4xl text-primary mt-2">L'Histoire StandardFood</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              StandardFood, c'est votre fusion de fast-food et de plats africains à petit prix, dans un cadre chic. Présents dans 5 adresses à Lomé, nous accueillons étudiants, familles et professionnels tous les jours.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { n: "5", l: "Adresses" },
                { n: "10+", l: "Années" },
                { n: "1000+", l: "Plats / jour" },
              ].map((s) => (
                <Counter key={s.l} n={s.n} l={s.l} />
              ))}
            </div>
            <Link to="/about" className="mt-8 inline-flex text-primary font-semibold hover:underline">En Savoir Plus →</Link>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-accent font-semibold text-sm uppercase tracking-widest">Avis</span>
          <h2 className="font-display font-extrabold text-4xl text-primary mt-2 mb-10">Ils nous aiment</h2>

          <div className="relative bg-[#EEF6EE] rounded-3xl p-8 md:p-12 min-h-[200px]">
            <motion.div key={tIdx} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (<Star key={i} className="w-5 h-5 fill-[#FFB800] text-[#FFB800]" />))}
              </div>
              <p className="text-lg italic text-foreground/90">"{testimonials[tIdx].text}"</p>
              <p className="mt-4 font-display font-bold text-primary">— {testimonials[tIdx].name}</p>
              <p className="text-xs text-muted-foreground">{testimonials[tIdx].date}</p>
            </motion.div>
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setTIdx(i)} className={`w-2 h-2 rounded-full transition ${i === tIdx ? "bg-primary w-6" : "bg-primary/30"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LOCATIONS STRIP */}
      <section className="py-16 px-6 bg-primary-dark text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display font-extrabold text-3xl text-center mb-10">Nos Adresses</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BRANCHES.map((b) => (
              <div key={b.id} className="bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10 hover:bg-white/10 transition">
                <div className="flex items-center gap-2 text-gold font-display font-bold"><MapPin className="w-4 h-4" />{b.name}</div>
                <p className="text-sm text-white/70 mt-1">{b.address}</p>
                <a href={`tel:${b.phone}`} className="mt-3 inline-flex items-center gap-1 text-xs text-white/90 hover:text-gold">
                  <Phone className="w-3 h-3" /> Appeler
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 px-6 bg-primary">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="font-display font-extrabold text-4xl md:text-5xl">Prêt à commander ?</h2>
          <p className="mt-3 text-white/85">Choisissez votre formule et passez commande en quelques secondes.</p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <a href={`https://wa.me/22891903088?text=${waMsg}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white text-primary px-7 py-3 rounded-full font-semibold hover:bg-gold transition">
              <MessageCircle className="w-4 h-4" /> Commander via WhatsApp
            </a>
            <Link to="/reserve" className="bg-accent text-white px-7 py-3 rounded-full font-semibold hover:bg-accent/90">Réserver une table</Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function Counter({ n, l }: { n: string; l: string }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="text-center">
      <div className="font-display font-extrabold text-3xl text-primary">{n}</div>
      <div className="text-xs uppercase text-muted-foreground tracking-wider mt-1">{l}</div>
    </motion.div>
  );
}
