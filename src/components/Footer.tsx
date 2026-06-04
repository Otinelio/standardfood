import { Link } from "@tanstack/react-router";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { BRANCHES } from "@/data/menu";

export function Footer() {
  return (
    <footer className="bg-primary-dark text-white mt-20">
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <div className="font-display font-extrabold text-2xl flex items-center gap-1">
            Standard<span className="text-gold">Food</span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent ml-0.5 mb-2 inline-block" />
          </div>
          <p className="mt-3 text-white/70 text-sm leading-relaxed">
            Votre fusion de fast-food et de plats africains — dans un cadre chic, à Lomé.
          </p>
        </div>

        <div>
          <h4 className="font-display font-bold mb-4 text-gold">Navigation</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li><Link to="/" className="hover:text-gold">Accueil</Link></li>
            <li><Link to="/menu" className="hover:text-gold">Menu</Link></li>
            <li><Link to="/about" className="hover:text-gold">À Propos</Link></li>
            <li><Link to="/gallery" className="hover:text-gold">Galerie</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Nos Adresses</Link></li>
            <li><Link to="/reserve" className="hover:text-gold">Réserver</Link></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="font-display font-bold mb-4 text-gold">Contact</h4>
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 mt-0.5 text-gold flex-shrink-0" />
            <span className="text-white/80">
              {BRANCHES.map((b) => b.name).join(" • ")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-gold" />
            <a href="tel:+22891903088" className="text-white/80 hover:text-gold">
              +228 91 90 30 88
            </a>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gold" />
            <span className="text-white/80">Ouvert jusqu'à tard</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} StandardFood. Tous droits réservés.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="flex items-center gap-1 hover:text-gold"><ExternalLink className="w-3 h-3" /> Instagram</a>
            <a href="#" className="flex items-center gap-1 hover:text-gold"><ExternalLink className="w-3 h-3" /> Facebook</a>
            <a href="#" className="flex items-center gap-1 hover:text-gold"><ExternalLink className="w-3 h-3" /> TikTok</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
