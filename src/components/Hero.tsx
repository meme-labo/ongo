"use client";

import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";

const HERO_BG = "/hero-treadmill.png";
const HERO_IMG = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1280&q=80&fit=crop";

export default function Hero() {
  return (
    <ScrollExpandMedia
      mediaType="image"
      mediaSrc={HERO_IMG}
      bgImageSrc={HERO_BG}
      title="CHAQUE PAS TE RAPPROCHE DU SOMMET"
      scrollToExpand="Défiler pour découvrir"
      textBlend={false}
    />
  );
}
