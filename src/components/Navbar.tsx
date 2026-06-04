import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingCart } from "lucide-react";
import { useCart } from "@/store/cartStore";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "À Propos" },
  { to: "/gallery", label: "Galerie" },
  { to: "/contact", label: "Nos Adresses" },
  { to: "/reserve", label: "Réserver" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useRouterState({ select: (s) => s.location });
  const count = useCart((s) => s.count());
  const lastBump = useCart((s) => s.lastBump);
  const setCartOpen = useCart((s) => s.setOpen);
  const onHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        onHero
          ? "bg-transparent text-white"
          : "bg-white/95 backdrop-blur-md text-foreground shadow-sm"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-1 font-display font-extrabold text-xl">
          <span className={onHero ? "text-white" : "text-primary"}>Standard</span>
          <span className={onHero ? "text-gold" : "text-primary"}>Food</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent ml-0.5 mb-2" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => {
            const active = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? onHero
                      ? "text-gold"
                      : "text-primary"
                    : onHero
                      ? "text-white/90 hover:text-white"
                      : "text-foreground/80 hover:text-primary"
                }`}
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="navpill"
                    className={`absolute left-3 right-3 -bottom-0.5 h-0.5 rounded-full ${onHero ? "bg-gold" : "bg-primary"}`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <motion.button
            onClick={() => setCartOpen(true)}
            key={lastBump}
            animate={lastBump ? { scale: [1, 1.2, 1] } : {}}
            className={`relative p-2 rounded-full transition ${onHero ? "hover:bg-white/10" : "hover:bg-muted"}`}
            aria-label="Panier"
          >
            <ShoppingCart className="w-5 h-5" />
            {count > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </motion.button>

          <Link
            to="/menu"
            className="hidden md:inline-flex items-center bg-primary text-primary-foreground hover:opacity-90 px-4 py-2 rounded-full text-sm font-semibold shadow-[var(--shadow-glow)]"
          >
            Commander
          </Link>

          <button
            className="lg:hidden p-2 rounded-md"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white text-foreground border-t"
          >
            <nav className="px-4 py-3 flex flex-col">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="py-3 border-b border-border/60 font-medium hover:text-primary"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/menu"
                className="mt-3 bg-primary text-primary-foreground text-center px-4 py-3 rounded-full font-semibold"
              >
                Commander
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
