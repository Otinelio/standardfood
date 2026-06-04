import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import type { MenuItem } from "@/data/menu";
import { formatFCFA } from "@/data/menu";
import { useCart } from "@/store/cartStore";

const categoryColors: Record<string, string> = {
  "Fast Food": "bg-accent text-white",
  "Cuisine Africaine": "bg-primary text-white",
  "Pâtisserie": "bg-gold text-foreground",
  "Boissons": "bg-blue-500 text-white",
  "Box & Formules": "bg-primary-dark text-white",
};

const labelColors: Record<string, string> = {
  Populaire: "bg-accent text-white",
  Epice: "bg-orange-500 text-white",
  Veggie: "bg-primary text-white",
};

export function MenuCard({ item }: { item: MenuItem }) {
  const add = useCart((s) => s.add);
  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="bg-card rounded-2xl overflow-hidden shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] flex flex-col"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${categoryColors[item.category]}`}>
          {item.category}
        </span>
        {item.labels?.map((l) => (
          <span
            key={l}
            className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${labelColors[l]}`}
          >
            {l}
          </span>
        ))}
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-lg text-foreground">{item.name}</h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2 flex-1">{item.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-display font-bold text-gold text-lg">{formatFCFA(item.price)}</span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => add(item)}
            className="inline-flex items-center gap-1 bg-primary text-primary-foreground hover:bg-primary-dark transition rounded-full px-3 py-1.5 text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Ajouter
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
