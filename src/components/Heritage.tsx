import { motion } from "framer-motion";
import { RevealGroup, RevealItem } from "./Reveal";
import { defaultViewport, scaleReveal } from "../lib/motion";

const STATS = [
  { value: "27", label: "Years of Atelier Craft" },
  { value: "180+", label: "Master Artisans" },
  { value: "12", label: "Heritage Embroidery Techniques" },
  { value: "5000+", label: "Hand-Embellished Garments" },
];

export function Heritage() {
  return (
    <section id="heritage" className="relative overflow-hidden bg-ivory py-28 md:py-40">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <RevealGroup>
          <RevealItem
            as={motion.span}
            className="mb-6 inline-block font-body text-[0.68rem] uppercase tracking-widest2 text-antiquegold"
          >
            The Atelier
          </RevealItem>
          <RevealItem
            as={motion.h2}
            className="text-balance font-display text-4xl font-light leading-tight text-ink sm:text-5xl md:text-6xl"
          >
            A House Built on{" "}
            <span className="italic text-maroon">Hand, Thread &amp; Time</span>
          </RevealItem>
          <RevealItem
            as={motion.p}
            className="mx-auto mt-8 max-w-2xl text-balance font-body text-base font-light leading-loose text-ink/70"
          >
            Om Creations began in a single room of hand-embroiderers, working
            zari and mirror onto silk by lamplight. Today, that same
            unhurried craft — passed from karigar to karigar — shapes every
            lehenga, saree and sherwani that leaves our atelier. Nothing is
            rushed. Nothing is machine-replicated. Each piece carries the
            fingerprints of the hands that made it.
          </RevealItem>
        </RevealGroup>

        <motion.div
          variants={scaleReveal}
          initial="hidden"
          whileInView="show"
          viewport={defaultViewport}
          className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-4xl font-light text-maroon md:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 font-body text-[0.68rem] uppercase tracking-widest text-ink/55">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-champagne/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-emerald/10 blur-3xl" />
    </section>
  );
}
