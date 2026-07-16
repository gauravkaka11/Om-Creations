import { motion } from "framer-motion";
import { defaultViewport, fadeUp } from "../lib/motion";

export function EditorialQuote() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-royal-deep to-ink py-32 md:py-48">
      <div className="pointer-events-none absolute inset-0 bg-radial-fade" />
      <motion.blockquote
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={defaultViewport}
        className="relative mx-auto max-w-4xl px-6 text-center"
      >
        <p className="text-balance font-display text-3xl italic leading-relaxed text-ivory sm:text-4xl md:text-5xl">
          &ldquo;Couture is not stitched. It is remembered — in every knot of
          zari, every hand-set mirror, every dupatta that has learned to
          move like breath.&rdquo;
        </p>
        <footer className="mt-8 font-body text-[0.68rem] uppercase tracking-widest2 text-champagne">
          Om Creations — Atelier Note
        </footer>
      </motion.blockquote>
    </section>
  );
}
