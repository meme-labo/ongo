const LINKS = ["Concept", "Configurations", "Galerie", "Contact"];

export default function Footer() {
  return (
    <footer className="bg-noir border-t border-stone-900 px-8 md:px-14 py-14">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-10">

        {/* Brand */}
        <div>
          <span
            className="text-creme text-4xl tracking-[.2em] block mb-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            ONGO
          </span>
          <span
            className="text-stone-600 text-[11px] font-light tracking-[.16em] uppercase"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Altitude · Performance · Discipline
          </span>
        </div>

        {/* Links */}
        <ul className="flex gap-8 list-none flex-wrap">
          {LINKS.map((l) => (
            <li key={l}>
              <a
                href="#"
                className="text-stone-500 text-[11px] font-semibold tracking-[.1em] uppercase
                           hover:text-stone-300 transition-colors duration-200"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Copyright */}
        <span
          className="text-stone-700 text-[11px] tracking-wider"
          style={{ fontFamily: "var(--font-body)" }}
        >
          © 2025 ONGO · Tous droits réservés
        </span>
      </div>

      {/* Bottom accent */}
      <div className="border-t border-stone-900 pt-8 flex items-center gap-3">
        <div className="w-8 h-px bg-cuivre opacity-40" />
        <span
          className="text-stone-700 text-[10px] font-semibold tracking-[.22em] uppercase"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Made in France
        </span>
      </div>
    </footer>
  );
}
