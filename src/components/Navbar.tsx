import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

const LINKS = [
  { label: "Collections", href: "#collections" },
  { label: "Bridal Couture", href: "#bridal" },
  { label: "Craftsmanship", href: "#craft" },
  { label: "Heritage", href: "#heritage" },
  { label: "Contact", href: "#footer" },
];

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setSolid(latest > 80);
  });

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ease-cinematic ${
        solid
          ? "bg-ivory/80 backdrop-blur-xl border-b border-champagne/40 shadow-soft"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#top"
          className={`font-display text-2xl tracking-[0.15em] transition-colors duration-500 ${
            solid ? "text-ink" : "text-ivory"
          }`}
        >
          OM CREATIONS
        </a>
        <ul className="hidden items-center gap-10 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`font-body text-[0.72rem] uppercase tracking-widest2 transition-colors duration-500 hover:text-antiquegold ${
                  solid ? "text-ink/80" : "text-ivory/85"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#footer"
          className={`hidden rounded-full border px-5 py-2 font-body text-[0.7rem] uppercase tracking-widest transition-colors duration-500 md:inline-block ${
            solid
              ? "border-ink/30 text-ink hover:border-antiquegold hover:text-antiquegold"
              : "border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory/10"
          }`}
        >
          Book an Appointment
        </a>
      </nav>
    </motion.header>
  );
}
