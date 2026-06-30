"use client";

import Image from "next/image";
import { NeonButton } from "@/components/ui/neon-button";

const PRODUCT_IMG = "/hero-treadmill.png";

export default function ProductPage() {
  return (
    <section
      id="produit"
      className="min-h-screen bg-noir py-24 px-8 md:px-16 lg:px-24"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={PRODUCT_IMG}
            alt="ONGO Tapis de marche"
            fill
            className="object-cover"
            style={{ filter: "saturate(0.85) brightness(0.95)" }}
          />
        </div>

        {/* Infos produit */}
        <div>
          <span
            className="text-cuivre text-[11px] font-semibold tracking-[.32em] uppercase block mb-4"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Édition Altitude
          </span>

          <h1
            className="text-creme leading-none mb-6"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(48px, 5vw, 80px)",
            }}
          >
            ONGO
            <br />
            <span className="text-stone-500">SOMMET PRO</span>
          </h1>

          <p
            className="text-stone-300 font-light leading-relaxed mb-8"
            style={{ fontFamily: "var(--font-body)", fontSize: "16px" }}
          >
            Le tapis de marche qui transforme ton espace en terrain
            d&apos;ascension. Moteur brushless silencieux, finition acier
            brossé, pliable en 3 secondes.
          </p>

          {/* Prix */}
          <div className="flex items-baseline gap-4 mb-10">
            <span
              className="text-creme text-4xl font-bold"
              style={{ fontFamily: "var(--font-display)", letterSpacing: ".02em" }}
            >
              1 490 €
            </span>
            <span
              className="text-stone-600 text-sm line-through"
              style={{ fontFamily: "var(--font-body)" }}
            >
              1 890 €
            </span>
            <span
              className="text-cuivre text-xs font-semibold tracking-wider uppercase"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Tarif fondateur
            </span>
          </div>

          {/* CTA */}
          <div className="flex flex-wrap gap-4">
            <NeonButton href="#inscription" variant="ghost" neon={false}>
              Commander
            </NeonButton>
            <NeonButton href="#specs" variant="ghost" neon={false}>
              Voir les specs
            </NeonButton>
          </div>

          {/* Badges */}
          <div
            className="mt-10 flex flex-wrap gap-6 text-stone-500 text-xs font-semibold tracking-widest uppercase"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <span>✓ Livraison France</span>
            <span>✓ Garantie 3 ans</span>
            <span>✓ Made in France</span>
          </div>
        </div>

      </div>
    </section>
  );
}
