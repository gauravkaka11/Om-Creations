import { motion } from "framer-motion";
import { defaultViewport, fadeUp, staggerContainer } from "../lib/motion";

const COLUMNS = [
  {
    heading: "Collections",
    links: ["Bridal Lehengas", "Designer Sarees", "Kurtis", "Festive Wear"],
  },
  {
    heading: "The House",
    links: ["Heritage", "Craftsmanship", "Atelier Journal", "Careers"],
  },
  {
    heading: "Client Care",
    links: ["Book an Appointment", "Bespoke Bridal", "Size Guide", "Care & Preservation"],
  },
];

export function Footer() {
  return (
    <footer id="footer" className="bg-ink pt-24 text-ivory">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={defaultViewport}
          className="grid grid-cols-1 gap-14 border-b border-ivory/10 pb-16 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]"
        >
          <motion.div variants={fadeUp}>
            <p className="font-display text-3xl tracking-[0.1em]">OM CREATIONS</p>
            <p className="mt-4 max-w-xs font-body text-sm font-light leading-relaxed text-ivory/60">
              Handcrafted bridal &amp; ethnic couture. Zari, mirror work and
              artisan embroidery, made to be worn for generations.
            </p>
          </motion.div>

          {COLUMNS.map((col) => (
            <motion.div key={col.heading} variants={fadeUp}>
              <p className="font-body text-[0.68rem] uppercase tracking-widest2 text-champagne">
                {col.heading}
              </p>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#top"
                      className="font-body text-sm font-light text-ivory/70 transition-colors duration-300 hover:text-champagne"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div variants={fadeUp}>
            <p className="font-body text-[0.68rem] uppercase tracking-widest2 text-champagne">
              Stay Close to the Atelier
            </p>
            <p className="mt-5 font-body text-sm font-light text-ivory/60">
              New collections, trunk shows &amp; bridal appointments.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-5 flex overflow-hidden rounded-full border border-ivory/25 focus-within:border-champagne"
            >
              <input
                type="email"
                required
                placeholder="Your email"
                className="w-full bg-transparent px-5 py-3 font-body text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 font-body text-xs uppercase tracking-widest text-champagne transition-colors hover:text-ivory"
              >
                Join
              </button>
            </form>
          </motion.div>
        </motion.div>

        <div className="flex flex-col items-center justify-between gap-4 py-8 font-body text-[0.65rem] uppercase tracking-widest text-ivory/40 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Om Creations. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#top" className="transition-colors hover:text-champagne">
              Instagram
            </a>
            <a href="#top" className="transition-colors hover:text-champagne">
              Pinterest
            </a>
            <a href="#top" className="transition-colors hover:text-champagne">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
