import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { PageTransition } from "@/components/PageTransition";
import { MenuCard } from "@/components/MenuCard";
import { MENU, CATEGORIES } from "@/data/menu";
import { useCart } from "@/store/cartStore";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — StandardFood" },
      { name: "description", content: "Découvrez tout notre menu : fast food, cuisine africaine, pâtisserie." },
    ],
  }),
  component: MenuPage,
});

const tabs = ["Tout", ...CATEGORIES] as const;
type Tab = (typeof tabs)[number];

function MenuPage() {
  const [active, setActive] = useState<Tab>("Tout");
  const setCartOpen = useCart((s) => s.setOpen);
  const count = useCart((s) => s.count());

  const items = active === "Tout" ? MENU : MENU.filter((m) => m.category === active);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-end overflow-hidden pt-16">
        <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=2000&q=80" alt="Menu StandardFood" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/60 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-12 text-white">
          <nav className="text-sm text-white/70 mb-3">
            <Link to="/" className="hover:text-gold">Accueil</Link> / <span className="text-white">Menu</span>
          </nav>
          <h1 className="font-display font-extrabold text-5xl md:text-6xl">Notre Menu</h1>
          <p className="mt-3 text-white/85 max-w-xl">Tout ce qu'il vous faut, de l'entrée au dessert.</p>
        </div>
      </section>

      {/* Tabs */}
      <div className="sticky top-16 z-40 bg-background/95 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-6 py-3 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActive(t)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition ${
                  active === t ? "bg-primary text-white" : "bg-muted text-foreground hover:bg-primary/10"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Items */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {items.map((item) => <MenuCard key={item.id} item={item} />)}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Floating cart button */}
      {count > 0 && (
        <motion.button
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          onClick={() => setCartOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-primary text-white rounded-full px-5 py-3 shadow-[var(--shadow-glow)] flex items-center gap-2 font-semibold hover:bg-primary-dark"
        >
          <ShoppingCart className="w-5 h-5" />
          Voir le panier ({count})
        </motion.button>
      )}
    </PageTransition>
  );
}
