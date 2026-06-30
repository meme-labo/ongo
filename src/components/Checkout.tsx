"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const PRODUCT_IMG = "/hero-treadmill.png";

type Step = "cart" | "shipping" | "payment" | "confirm";

export default function Checkout() {
  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "",
    address: "", city: "", zip: "",
    card: "", expiry: "", cvv: "",
  });

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const inputCls =
    "w-full bg-transparent border border-stone-700 text-creme placeholder:text-stone-600 px-4 py-3 text-sm outline-none focus:border-cuivre transition-colors duration-200";

  return (
    <section id="commander" className="bg-noir py-24 px-6 md:px-16">
      <div className="max-w-5xl mx-auto">

        {/* Steps indicator */}
        <div className="flex items-center gap-0 mb-16" style={{ fontFamily: "var(--font-body)" }}>
          {(["cart", "shipping", "payment", "confirm"] as Step[]).map((s, i) => {
            const labels = ["Panier", "Livraison", "Paiement", "Confirmation"];
            const active = s === step;
            const done = ["cart","shipping","payment","confirm"].indexOf(s) < ["cart","shipping","payment","confirm"].indexOf(step);
            return (
              <div key={s} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className="w-7 h-7 flex items-center justify-center text-xs font-bold border"
                    style={{
                      borderColor: active ? "#C9622F" : done ? "#C9622F" : "#3A3836",
                      color: active ? "#C9622F" : done ? "#C9622F" : "#5A5652",
                      background: active ? "rgba(201,98,47,.12)" : "transparent",
                    }}
                  >
                    {done ? "✓" : i + 1}
                  </div>
                  <span className="text-[10px] tracking-[.14em] uppercase mt-1"
                    style={{ color: active ? "#C9622F" : "#5A5652" }}>
                    {labels[i]}
                  </span>
                </div>
                {i < 3 && <div className="w-12 md:w-20 h-px mb-5 mx-1" style={{ background: done ? "#C9622F" : "#3A3836" }} />}
              </div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-[1fr_340px] gap-12 items-start">

          {/* Left — form area */}
          <div>
            {step === "cart" && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <h2 className="text-creme mb-8 leading-none" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 56px)" }}>
                  TON PANIER
                </h2>
                <div className="border border-stone-800 p-6 flex gap-6 items-center mb-6">
                  <div className="relative w-24 h-20 flex-shrink-0 overflow-hidden">
                    <Image src={PRODUCT_IMG} alt="ONGO Sommet Pro" fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-creme font-semibold mb-1" style={{ fontFamily: "var(--font-display)", fontSize: "20px", letterSpacing: ".04em" }}>ONGO SOMMET PRO</p>
                    <p className="text-stone-500 text-xs tracking-widest uppercase mb-2" style={{ fontFamily: "var(--font-body)" }}>Édition Altitude · Noir Acier</p>
                    <p className="text-cuivre font-bold" style={{ fontFamily: "var(--font-body)" }}>1 490 €</p>
                  </div>
                  <span className="text-stone-700 text-xs" style={{ fontFamily: "var(--font-body)" }}>Qté : 1</span>
                </div>
                <button
                  onClick={() => setStep("shipping")}
                  className="w-full border border-stone-600 text-creme py-4 text-sm font-bold tracking-[.14em] uppercase hover:border-creme transition-colors duration-200 cursor-pointer"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Continuer vers la livraison →
                </button>
              </motion.div>
            )}

            {step === "shipping" && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <h2 className="text-creme mb-8 leading-none" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 56px)" }}>
                  LIVRAISON
                </h2>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input placeholder="Prénom" value={form.firstName} onChange={set("firstName")} className={inputCls} style={{ fontFamily: "var(--font-body)" }} />
                  <input placeholder="Nom" value={form.lastName} onChange={set("lastName")} className={inputCls} style={{ fontFamily: "var(--font-body)" }} />
                </div>
                <input placeholder="Adresse e-mail" value={form.email} onChange={set("email")} type="email" className={`${inputCls} mb-4`} style={{ fontFamily: "var(--font-body)" }} />
                <input placeholder="Adresse" value={form.address} onChange={set("address")} className={`${inputCls} mb-4`} style={{ fontFamily: "var(--font-body)" }} />
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <input placeholder="Ville" value={form.city} onChange={set("city")} className={inputCls} style={{ fontFamily: "var(--font-body)" }} />
                  <input placeholder="Code postal" value={form.zip} onChange={set("zip")} className={inputCls} style={{ fontFamily: "var(--font-body)" }} />
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep("cart")} className="border border-stone-800 text-stone-500 px-8 py-4 text-sm font-bold tracking-widest uppercase hover:border-stone-600 hover:text-stone-300 transition-colors duration-200 cursor-pointer" style={{ fontFamily: "var(--font-body)" }}>← Retour</button>
                  <button onClick={() => setStep("payment")} className="flex-1 border border-stone-600 text-creme py-4 text-sm font-bold tracking-[.14em] uppercase hover:border-creme transition-colors duration-200 cursor-pointer" style={{ fontFamily: "var(--font-body)" }}>Continuer vers le paiement →</button>
                </div>
              </motion.div>
            )}

            {step === "payment" && (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <h2 className="text-creme mb-8 leading-none" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4vw, 56px)" }}>
                  PAIEMENT
                </h2>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-4 h-4 border border-cuivre flex items-center justify-center">
                    <div className="w-2 h-2 bg-cuivre" />
                  </div>
                  <span className="text-stone-300 text-sm" style={{ fontFamily: "var(--font-body)" }}>Carte bancaire</span>
                  <div className="ml-auto flex gap-2 opacity-40">
                    {["VISA", "MC", "AMEX"].map(b => (
                      <span key={b} className="text-stone-400 text-[10px] border border-stone-700 px-1.5 py-0.5" style={{ fontFamily: "var(--font-body)" }}>{b}</span>
                    ))}
                  </div>
                </div>
                <input placeholder="Numéro de carte" value={form.card} onChange={set("card")} maxLength={19} className={`${inputCls} mb-4`} style={{ fontFamily: "var(--font-body)" }} />
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <input placeholder="MM / AA" value={form.expiry} onChange={set("expiry")} maxLength={7} className={inputCls} style={{ fontFamily: "var(--font-body)" }} />
                  <input placeholder="CVV" value={form.cvv} onChange={set("cvv")} maxLength={4} className={inputCls} style={{ fontFamily: "var(--font-body)" }} />
                </div>
                <div className="flex items-center gap-2 mb-8 text-stone-600 text-xs" style={{ fontFamily: "var(--font-body)" }}>
                  <span>🔒</span>
                  <span>Paiement sécurisé SSL — vos données ne sont jamais stockées</span>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep("shipping")} className="border border-stone-800 text-stone-500 px-8 py-4 text-sm font-bold tracking-widest uppercase hover:border-stone-600 hover:text-stone-300 transition-colors duration-200 cursor-pointer" style={{ fontFamily: "var(--font-body)" }}>← Retour</button>
                  <button onClick={() => setStep("confirm")} className="flex-1 bg-cuivre text-creme py-4 text-sm font-bold tracking-[.14em] uppercase hover:bg-cuivre-light transition-colors duration-200 cursor-pointer" style={{ fontFamily: "var(--font-body)" }}>Confirmer la commande</button>
                </div>
              </motion.div>
            )}

            {step === "confirm" && (
              <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="text-center py-12">
                <div className="w-14 h-14 border border-cuivre flex items-center justify-center mx-auto mb-8 text-cuivre text-2xl">✓</div>
                <h2 className="text-creme mb-4 leading-none" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 5vw, 64px)" }}>
                  COMMANDE<br />CONFIRMÉE
                </h2>
                <p className="text-stone-400 font-light leading-relaxed max-w-sm mx-auto" style={{ fontFamily: "var(--font-body)", fontSize: "15px" }}>
                  Un e-mail de confirmation a été envoyé à <span className="text-creme">{form.email || "ton adresse"}</span>. Tu recevras le suivi de livraison sous 24h.
                </p>
              </motion.div>
            )}
          </div>

          {/* Right — order summary */}
          {step !== "confirm" && (
            <div className="border border-stone-800 p-6 sticky top-28" style={{ fontFamily: "var(--font-body)" }}>
              <p className="text-stone-500 text-[10px] font-semibold tracking-[.2em] uppercase mb-6">Récapitulatif</p>
              <div className="flex gap-4 mb-6">
                <div className="relative w-16 h-14 flex-shrink-0 overflow-hidden">
                  <Image src={PRODUCT_IMG} alt="ONGO" fill className="object-cover" />
                </div>
                <div>
                  <p className="text-creme text-sm font-semibold" style={{ fontFamily: "var(--font-display)", letterSpacing: ".04em" }}>ONGO SOMMET PRO</p>
                  <p className="text-stone-600 text-xs mt-0.5">Édition Altitude</p>
                </div>
              </div>
              <div className="space-y-3 text-sm border-t border-stone-800 pt-4 mb-4">
                <div className="flex justify-between">
                  <span className="text-stone-500">Sous-total</span>
                  <span className="text-creme">1 490 €</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Livraison</span>
                  <span className="text-cuivre text-xs font-semibold tracking-wider">OFFERTE</span>
                </div>
              </div>
              <div className="flex justify-between border-t border-stone-800 pt-4">
                <span className="text-stone-300 font-semibold text-sm">Total</span>
                <span className="text-creme font-bold text-lg" style={{ fontFamily: "var(--font-display)", letterSpacing: ".04em" }}>1 490 €</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
