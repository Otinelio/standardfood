import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X, Trash2, Plus, Minus, ShoppingCart, UtensilsCrossed, ShoppingBag,
  Truck, CheckCircle, MapPin, Phone, User, Clock, MessageCircle,
} from "lucide-react";
import { useCart } from "@/store/cartStore";
import { BRANCHES, formatFCFA, type Branch } from "@/data/menu";

type Step = 1 | 2 | 3;
type Mode = "sur-place" | "emporter" | "livraison";

export function CartDrawer() {
  const { isOpen, setOpen, lines, inc, dec, remove, clear, total } = useCart();
  const [step, setStep] = useState<Step>(1);
  const [mode, setMode] = useState<Mode | null>(null);
  const [branch, setBranch] = useState<Branch | null>(null);
  const [name, setName] = useState("");
  const [arrival, setArrival] = useState("");
  const [street, setStreet] = useState("");
  const [landmark, setLandmark] = useState("");
  const [phone, setPhone] = useState("");

  const close = () => {
    setOpen(false);
    setTimeout(() => { setStep(1); }, 300);
  };

  const buildMessage = () => {
    const head = `Nouvelle Commande - StandardFood ${branch?.name ?? ""}`;
    const sep = "---------------------------------";
    const items = lines.map((l) => `${l.item.name} x${l.qty} - ${l.item.price * l.qty} FCFA`).join("\n");
    const totalLine = `Total: ${total()} FCFA`;
    let body = "";
    if (mode === "sur-place") {
      body = `Mode: Sur Place (commande anticipee)\nAdresse: StandardFood ${branch?.name}\nHeure d'arrivee: ${arrival || "Non precisee"}\nNom: ${name}`;
    } else if (mode === "emporter") {
      body = `Mode: A emporter\nAdresse: StandardFood ${branch?.name}\nHeure de passage: ${arrival || "Non precisee"}\nNom: ${name}`;
    } else {
      body = `Mode: Livraison\nAdresse de livraison: ${street}\nRepere: ${landmark || "Aucun"}\nTelephone: ${phone}\nNom: ${name}`;
    }
    return [head, sep, body, sep, items, sep, totalLine, sep].join("\n");
  };

  const sendWhatsApp = () => {
    if (!branch) return;
    const phoneNum = branch.phone.replace(/\D/g, "");
    const msg = encodeURIComponent(buildMessage());
    window.open(`https://wa.me/${phoneNum}?text=${msg}`, "_blank");
    clear();
    close();
  };

  const step3Ready =
    mode === "livraison"
      ? !!branch && !!name && !!street && !!phone
      : !!branch && !!name;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:max-w-lg bg-background z-[70] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b flex items-center justify-between">
              <div className="flex items-center gap-2 font-display font-bold text-lg">
                <ShoppingCart className="w-5 h-5 text-primary" />
                Mon Panier
              </div>
              <button onClick={close} className="p-2 hover:bg-muted rounded-full"><X className="w-5 h-5" /></button>
            </div>

            {/* Progress */}
            <div className="px-4 py-3 flex gap-2">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 flex-1 rounded-full transition ${
                    step >= s ? "bg-primary" : "bg-muted"
                  }`}
                />
              ))}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-4">
              {lines.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">
                  <ShoppingCart className="w-10 h-10 mx-auto mb-3 opacity-40" />
                  Votre panier est vide
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-3">
                      {lines.map((l) => (
                        <div key={l.item.id} className="flex gap-3 bg-card p-3 rounded-xl border">
                          <img src={l.item.image} alt={l.item.name} className="w-16 h-16 rounded-lg object-cover" />
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between gap-2">
                              <h4 className="font-semibold text-sm truncate">{l.item.name}</h4>
                              <button onClick={() => remove(l.item.id)} className="text-accent shrink-0"><Trash2 className="w-4 h-4" /></button>
                            </div>
                            <p className="text-xs text-muted-foreground">{formatFCFA(l.item.price)}</p>
                            <div className="mt-2 flex items-center justify-between">
                              <div className="flex items-center gap-2 bg-muted rounded-full">
                                <button onClick={() => dec(l.item.id)} className="p-1.5"><Minus className="w-3 h-3" /></button>
                                <span className="text-sm font-semibold w-5 text-center">{l.qty}</span>
                                <button onClick={() => inc(l.item.id)} className="p-1.5"><Plus className="w-3 h-3" /></button>
                              </div>
                              <span className="text-sm font-bold text-gold">{formatFCFA(l.item.price * l.qty)}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div key="s2" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
                      <h3 className="font-display font-bold text-xl">Comment souhaitez-vous votre commande ?</h3>
                      <p className="text-sm text-muted-foreground mb-5">Choisissez votre mode de réception</p>
                      <div className="space-y-3">
                        {[
                          { id: "sur-place", icon: UtensilsCrossed, label: "Sur Place", sub: "Mangez dans le restaurant — commandez à l'avance, évitez la queue", badge: "Evitez la queue", badgeColor: "bg-primary/15 text-primary" },
                          { id: "emporter", icon: ShoppingBag, label: "À Emporter", sub: "Récupérez votre commande prête au comptoir — sans attendre", badge: "Prêt à récupérer", badgeColor: "bg-gold/20 text-foreground" },
                          { id: "livraison", icon: Truck, label: "Livraison", sub: "Recevez votre commande directement chez vous", badge: "À domicile", badgeColor: "bg-accent/15 text-accent" },
                        ].map((opt) => {
                          const Icon = opt.icon;
                          const selected = mode === opt.id;
                          return (
                            <button
                              key={opt.id}
                              onClick={() => setMode(opt.id as Mode)}
                              className={`relative w-full text-left p-4 rounded-2xl border-2 transition flex gap-3 items-start ${
                                selected ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 bg-card"
                              }`}
                            >
                              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${selected ? "bg-primary text-white" : "bg-muted"}`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <div className="flex-1">
                                <div className="font-display font-bold">{opt.label}</div>
                                <p className="text-xs text-muted-foreground mt-0.5">{opt.sub}</p>
                                <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-[10px] font-semibold ${opt.badgeColor}`}>{opt.badge}</span>
                              </div>
                              {selected && <CheckCircle className="w-5 h-5 text-primary absolute top-3 right-3" />}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                      <div>
                        <h3 className="font-display font-bold text-xl flex items-center gap-2">
                          {mode === "livraison" ? <Truck className="w-5 h-5 text-primary" /> : <MapPin className="w-5 h-5 text-primary" />}
                          {mode === "livraison" ? "Votre adresse de livraison" : "Dans quel restaurant ?"}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {mode === "livraison" ? "Choisissez la cuisine qui traitera votre commande" : "Choisissez l'adresse la plus proche"}
                        </p>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-2">
                        {BRANCHES.map((b) => {
                          const sel = branch?.id === b.id;
                          return (
                            <button
                              key={b.id}
                              onClick={() => setBranch(b)}
                              className={`relative text-left p-3 rounded-xl border-2 transition ${
                                sel ? "border-primary bg-primary/5" : "border-border hover:border-primary/50 bg-card"
                              }`}
                            >
                              <div className="font-bold flex items-center gap-1.5 text-sm"><MapPin className="w-3.5 h-3.5 text-primary" />{b.name}</div>
                              <p className="text-xs text-muted-foreground mt-1">{b.address}</p>
                              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1"><Phone className="w-3 h-3" />{b.phoneDisplay}</p>
                              {sel && <CheckCircle className="w-4 h-4 text-primary absolute top-2 right-2" />}
                            </button>
                          );
                        })}
                      </div>

                      {mode === "livraison" && (
                        <div className="space-y-2">
                          <FieldIcon icon={MapPin}><input value={street} onChange={(e) => setStreet(e.target.value)} placeholder="Rue / Quartier" className="field" /></FieldIcon>
                          <FieldIcon icon={MapPin}><input value={landmark} onChange={(e) => setLandmark(e.target.value)} placeholder="Repère (facultatif)" className="field" /></FieldIcon>
                          <FieldIcon icon={Phone}><input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Téléphone" className="field" /></FieldIcon>
                        </div>
                      )}

                      <FieldIcon icon={User}>
                        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre prénom" className="field" />
                      </FieldIcon>

                      {mode !== "livraison" && (
                        <FieldIcon icon={Clock}>
                          <input value={arrival} onChange={(e) => setArrival(e.target.value)} placeholder={mode === "sur-place" ? "Heure d'arrivée prévue (facultatif)" : "Heure de passage prévue (facultatif)"} className="field" />
                        </FieldIcon>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {lines.length > 0 && (
              <div className="border-t p-4 space-y-3 bg-card">
                <div className="flex justify-between font-display font-bold text-lg">
                  <span>Total</span>
                  <span className="text-gold">{formatFCFA(total())}</span>
                </div>
                {step === 1 && (
                  <>
                    <button onClick={() => setStep(2)} className="w-full bg-primary text-primary-foreground rounded-full py-3 font-semibold hover:bg-primary-dark">
                      Valider et continuer
                    </button>
                    <button onClick={clear} className="w-full text-accent text-xs flex items-center justify-center gap-1">
                      <Trash2 className="w-3 h-3" /> Vider le panier
                    </button>
                  </>
                )}
                {step === 2 && (
                  <div className="flex gap-2">
                    <button onClick={() => setStep(1)} className="px-4 py-3 rounded-full border font-semibold">Retour</button>
                    <button
                      disabled={!mode}
                      onClick={() => setStep(3)}
                      className="flex-1 bg-primary text-primary-foreground rounded-full py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-dark"
                    >
                      Suivant
                    </button>
                  </div>
                )}
                {step === 3 && (
                  <div className="flex gap-2">
                    <button onClick={() => setStep(2)} className="px-4 py-3 rounded-full border font-semibold">Retour</button>
                    <button
                      disabled={!step3Ready}
                      onClick={sendWhatsApp}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-full py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-dark"
                    >
                      <MessageCircle className="w-4 h-4" /> Commander sur WhatsApp
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function FieldIcon({ icon: Icon, children }: { icon: React.ComponentType<{ className?: string }>; children: React.ReactNode }) {
  return (
    <label className="flex items-center gap-2 bg-card border rounded-xl px-3 has-[input:focus]:border-primary">
      <Icon className="w-4 h-4 text-muted-foreground" />
      {children}
      <style>{`.field { outline: none; background: transparent; padding: 0.75rem 0; flex: 1; font-size: 0.875rem; width: 100%; }`}</style>
    </label>
  );
}
