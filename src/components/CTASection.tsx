"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const BG_IMG =
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80&fit=crop";

export default function CTASection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [email, setEmail]       = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError]       = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError(true);
      return;
    }
    setError(false);
    setSubmitted(true);
  }

  return (
    <section id="inscription" ref={ref} className="relative overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src={BG_IMG}
          alt="Montagne au lever du soleil"
          fill className="object-cover"
          style={{ filter: "saturate(0.4) brightness(0.32)" }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(15,15,16,.65) 0%, rgba(42,45,49,.9) 100%)",
          }}
        />
      </div>
      <div className="absolute top-0 inset-x-0 h-px bg-cuivre opacity-40" />

      {/* Content */}
      <div className="relative z-10 py-32 px-8 text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            className="text-cuivre text-[11px] font-semibold tracking-[.32em] uppercase block mb-6"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Précommande — Édition limitée
          </span>

          <h2
            className="text-creme mb-6 leading-none"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(52px, 7vw, 96px)",
            }}
          >
            L&apos;ASCENSION
            <br />COMMENCE
            <br />
            <span className="text-cuivre">CHEZ TOI</span>
          </h2>

          <p
            className="text-stone-300 font-light leading-relaxed mb-12"
            style={{ fontFamily: "var(--font-body)", fontSize: "17px" }}
          >
            Inscris-toi pour accéder en priorité à la précommande.
            Tarif fondateur, livraison France métropolitaine.
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="border border-cuivre/40 bg-cuivre/10 px-8 py-6 text-creme font-semibold text-lg tracking-wide"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Tu es sur la liste. On te contacte bientôt. ✓
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="flex max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(false); }}
                  placeholder="ton@email.com"
                  aria-label="Adresse e-mail"
                  className="flex-1 bg-white/5 border border-stone-600 border-r-0 text-creme
                             placeholder:text-stone-600 px-5 py-4 text-sm outline-none
                             focus:border-cuivre transition-colors duration-200"
                  style={{ fontFamily: "var(--font-body)" }}
                />
                <button
                  type="submit"
                  className="bg-cuivre text-creme border border-cuivre px-7 py-4
                             text-[11px] font-bold tracking-[.12em] uppercase whitespace-nowrap
                             hover:bg-cuivre-light transition-colors duration-200 cursor-pointer"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  S&apos;inscrire
                </button>
              </div>

              {error && (
                <p
                  className="mt-3 text-cuivre text-xs"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Entre une adresse e-mail valide.
                </p>
              )}

              <div
                className="mt-5 flex items-center justify-center gap-6 text-stone-600 text-xs flex-wrap"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <span>✓ Livraison France métropolitaine</span>
                <span>✓ Précommande limitée</span>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
