"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: "20",   unit: "km/h", label: "Vitesse maximale"   },
  { value: "38",   unit: "dB",   label: "Niveau sonore"      },
  { value: "120",  unit: "kg",   label: "Charge maximale"    },
  { value: "100%", unit: "",     label: "Finition acier brossé" },
];

const FEATURES = [
  "Surface antidérapante haute densité",
  "Moteur brushless silencieux",
  "Pliable en 3 secondes",
  "App connectée iOS & Android",
  "Mode marche 0,5 – 12 km/h",
  "Mode run jusqu'à 20 km/h",
];

export default function Specs() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="specs"
      ref={ref}
      className="py-28 px-8 md:px-14"
      style={{
        background:
          "linear-gradient(135deg, #1E2024 0%, #2A2D31 25%, #1A1C1F 50%, #242729 75%, #0F0F10 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span
            className="text-cuivre text-[11px] font-semibold tracking-[.32em] uppercase block mb-5"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Spécifications
          </span>
          <h2
            className="text-creme leading-none"
            style={{ fontFamily: "var(--font-display)", fontSize: "clamp(44px, 5.5vw, 80px)" }}
          >
            CONSTRUIT POUR
            <br />
            <span className="text-stone-500">NE JAMAIS FLÉCHIR</span>
          </h2>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-stone-700 mb-px">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.1 }}
              className="bg-noir p-10 text-center"
            >
              <span
                className="text-cuivre block leading-none mb-2"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(56px, 6vw, 88px)",
                }}
              >
                {s.value}
                {s.unit && (
                  <span className="text-stone-600" style={{ fontSize: "0.42em" }}>
                    {s.unit}
                  </span>
                )}
              </span>
              <span
                className="text-stone-500 text-[11px] font-semibold tracking-[.16em] uppercase"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="bg-noir p-10 md:px-14 grid sm:grid-cols-2 md:grid-cols-3 gap-4"
        >
          {FEATURES.map((f) => (
            <div key={f} className="flex items-center gap-3 group">
              <span className="w-1.5 h-1.5 rounded-full bg-cuivre flex-shrink-0 group-hover:scale-[1.8] transition-transform duration-200" />
              <span
                className="text-stone-300 text-sm font-light"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {f}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
