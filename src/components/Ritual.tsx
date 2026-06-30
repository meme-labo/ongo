"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const PILLARS = [
  {
    icon: "◈",
    title: "Discipline",
    desc: "Un rituel quotidien forge plus que le corps. Il sculpte la volonté, jour après jour.",
  },
  {
    icon: "◉",
    title: "Altitude",
    desc: "Chaque mètre parcouru chez toi est un pas de plus vers ta version supérieure.",
  },
  {
    icon: "◫",
    title: "Précision",
    desc: "Matériaux industriels, finitions acier brossé. Construit pour ne jamais fléchir.",
  },
];


export default function Ritual() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="le-rituel"
      ref={ref}
      className="relative py-28 px-8 md:px-16 overflow-hidden"
      style={{
        backgroundColor: "#2A2D31",
        backgroundImage:
          "radial-gradient(ellipse at 20% 50%, rgba(60,63,68,.45) 0%, transparent 60%)," +
          "radial-gradient(ellipse at 80% 15%, rgba(15,15,16,.65) 0%, transparent 55%)",
      }}
    >
      {/* grain texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "256px",
        }}
      />
      {/* vertical accent line */}
      <div
        className="absolute left-14 top-0 bottom-0 w-px hidden md:block"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(201,98,47,.35), transparent)",
        }}
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <span
            className="text-cuivre text-[11px] font-semibold tracking-[.32em] uppercase block mb-5"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Le rituel
          </span>
          <h2
            className="text-creme mb-8 leading-none"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(46px, 6vw, 88px)",
            }}
          >
            UN GESTE BANAL.
            <br />
            <span className="text-stone-500">UNE AMBITION</span> TOTALE.
          </h2>
          <p
            className="text-stone-300 font-light leading-relaxed max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-body)", fontSize: "clamp(15px, 1.5vw, 18px)" }}
          >
            Marcher. Un geste si simple qu&apos;on l&apos;oublie. ONGO le réenchante — en terrain
            de jeu mental, en piste d&apos;ascension quotidienne. Tu n&apos;as plus d&apos;excuse.
            Tu as une rampe de lancement.
          </p>
        </motion.div>

        {/* Pillars */}
        <div className="grid md:grid-cols-3 gap-px bg-stone-700">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.15 + i * 0.14, ease: "easeOut" }}
              className="group bg-ardoise p-10 hover:bg-[#2e3135] transition-colors duration-300"
            >
              <span
                className="text-cuivre text-3xl block mb-5 group-hover:scale-110 transition-transform duration-300 origin-left"
              >
                {p.icon}
              </span>
              <h3
                className="text-creme text-3xl mb-3"
                style={{ fontFamily: "var(--font-display)", letterSpacing: ".04em" }}
              >
                {p.title}
              </h3>
              <p
                className="text-stone-400 text-sm leading-relaxed font-light"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
