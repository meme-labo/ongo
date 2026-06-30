"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const IMAGES = [
  {
    src: "/gallery-treadmill-detail.png",
    alt: "Détail accoudoir ONGO",
    tall: true,
  },
  {
    src: "https://images.unsplash.com/photo-1558865869-c93f6f8482af?w=800&q=80&fit=crop",
    alt: "Texture béton brut",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80&fit=crop",
    alt: "Détail montagne enneigée",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a?w=800&q=80&fit=crop",
    alt: "Architecture brutaliste",
    tall: false,
  },
  {
    src: "https://images.unsplash.com/photo-1473773508845-188df298d2d1?w=800&q=80&fit=crop",
    alt: "Brume matinale en forêt",
    tall: false,
  },
];

export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const headerY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section
      id="galerie"
      ref={ref}
      className="py-28 px-8 md:px-14 bg-ardoise"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ y: headerY }}
        className="mb-12"
      >
        <span
          className="text-cuivre text-[11px] font-semibold tracking-[.32em] uppercase block mb-5"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Univers
        </span>
        <h2
          className="text-creme leading-none"
          style={{ fontFamily: "var(--font-display)", fontSize: "clamp(44px, 5.5vw, 80px)" }}
        >
          L&apos;ESTHÉTIQUE
          <br />
          <span className="text-stone-500">DE L&apos;ALTITUDE</span>
        </h2>
      </motion.div>

      {/* Masonry grid 3×2 */}
      <div
        className="grid gap-[3px]"
        style={{
          gridTemplateColumns: "2fr 1fr 1fr",
          gridTemplateRows: "300px 260px",
        }}
      >
        {IMAGES.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
            className={`relative overflow-hidden group${img.tall ? " row-span-2" : ""}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-all duration-700 ease-out group-hover:scale-105"
              style={{ filter: "saturate(0.45) brightness(0.78)" }}
            />
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: "linear-gradient(to top, rgba(15,15,16,.75) 0%, transparent 60%)",
              }}
            />
            <span
              className="absolute bottom-4 left-5 text-stone-300 text-[11px] font-semibold tracking-[.12em] uppercase
                         opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {img.alt}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
