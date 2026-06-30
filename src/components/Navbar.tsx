"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { NeonButton } from "@/components/ui/neon-button";

const LINKS = [
  { label: "Le rituel",  href: "#le-rituel" },
  { label: "Configs",    href: "#configs"   },
  { label: "Galerie",    href: "#galerie"   },
  { label: "Specs",      href: "#specs"     },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-8 md:px-14 py-5 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(15,15,16,0.96)"
          : "linear-gradient(to bottom, rgba(15,15,16,0.65) 0%, transparent 100%)",
        backdropFilter: scrolled ? "blur(14px)" : "none",
      }}
    >
      {/* Logo */}
      <a
        href="/"
        className="text-creme tracking-[.2em] text-2xl leading-none"
        style={{ fontFamily: "var(--font-display)" }}
      >
        ONGO
      </a>

      {/* Links */}
      <ul className="hidden md:flex gap-8 list-none">
        {LINKS.map(({ label, href }) => (
          <li key={href}>
            <a
              href={href}
              className="text-stone-300 text-[11px] font-semibold tracking-[.14em] uppercase
                         hover:text-creme transition-colors duration-200"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <NeonButton href="#inscription" size="sm">Commander</NeonButton>
    </motion.nav>
  );
}
