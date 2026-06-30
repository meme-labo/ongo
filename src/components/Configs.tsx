"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const CONFIGS = [
  {
    number: "01",
    name: "SOMMET",
    tagline: "L'essentiel, sans compromis",
    desc: "Configuration épurée pour ceux qui n'ont besoin que du silence et du mouvement. Finition acier mat, silhouette architecturale.",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&fit=crop",
    alt: "Architecture brutaliste minimaliste",
    tags: ["Silencieux 38 dB", "Pliable", "0 – 12 km/h"],
  },
  {
    number: "02",
    name: "EXPÉDITION",
    tagline: "Connecté. Tracké. Maîtrisé.",
    desc: "Écran de pilotage intégré, app connectée, suivi de performance en temps réel. Pour ceux qui mesurent chaque ascension.",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80&fit=crop",
    alt: "Setup tech et performance",
    tags: ["App connectée", "0 – 20 km/h", "Écran HD"],
  },
  {
    number: "03",
    name: "AUBE",
    tagline: "L'immersion totale",
    desc: "Éclairage ambiant intégré, port audio, mode paysage. Transforme ton espace en terrain de méditation en mouvement.",
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80&fit=crop",
    alt: "Ambiance aube et montagne",
    tags: ["Lumière ambiante", "Mode méditation", "Son spatial"],
  },
];

export default function Configs() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="configs" ref={ref} className="py-28 px-8 md:px-14 bg-noir">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="mb-14"
      >
        <span
          className="text-cuivre text-[11px] font-semibold tracking-[.32em] uppercase block mb-5"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Configurations
        </span>
        <h2
          className="text-creme leading-none"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(44px, 5.5vw, 80px)" }}
        >
          3 MISES EN PLACE.
          <br />
          <span className="text-stone-500">UN SEUL OBJECTIF.</span>
        </h2>
      </motion.div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-px bg-stone-700">
        {CONFIGS.map((c, i) => (
          <motion.article
            key={c.number}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: i * 0.13, ease: [0.22, 1, 0.36, 1] }}
            className="group bg-stone-900 flex flex-col overflow-hidden"
          >
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
              <Image
                src={c.img}
                alt={c.alt}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ filter: "grayscale(25%) brightness(0.72)" }}
              />
              <span
                className="absolute top-4 right-5 text-creme opacity-[.14] leading-none select-none"
                style={{ fontFamily: "var(--font-display)", fontSize: "82px" }}
              >
                {c.number}
              </span>
              {/* cuivre stripe */}
              <div className="absolute bottom-0 inset-x-0 h-[2px] bg-cuivre scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500" />
            </div>

            {/* Body */}
            <div className="p-8 flex flex-col flex-1">
              <h3
                className="text-creme text-3xl mb-1"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {c.name}
              </h3>
              <p
                className="text-cuivre text-[11px] font-semibold tracking-[.16em] uppercase mb-4"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {c.tagline}
              </p>
              <p
                className="text-stone-400 text-sm leading-relaxed font-light flex-1 mb-6"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {c.desc}
              </p>
              <div className="flex flex-wrap gap-2 mb-7">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className="border border-stone-700 group-hover:border-cuivre text-stone-400 group-hover:text-stone-300
                               text-[10px] font-semibold tracking-[.1em] uppercase px-3 py-1.5 transition-colors duration-300"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href="#inscription"
                className="self-start text-stone-400 hover:text-creme text-xs font-bold tracking-[.16em] uppercase
                           border-b border-stone-700 hover:border-cuivre pb-0.5 transition-colors duration-200 cursor-pointer"
                style={{ fontFamily: "var(--font-body)" }}
              >
                En savoir plus →
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
