import { motion } from "framer-motion";
import { RevealGroup, RevealItem } from "./Reveal";
import { MotifPattern } from "./MotifPattern";
import { defaultViewport, fadeUp, staggerContainer } from "../lib/motion";

const CATEGORIES = [
  {
    title: "Bridal Lehengas",
    desc: "Hand-embroidered zari & dabka on pure silk",
    from: "from-maroon",
    to: "to-maroon-deep",
    accent: "#D9BE8F",
  },
  {
    title: "Designer Sarees",
    desc: "Banarasi weaves with hand-finished borders",
    from: "from-emerald",
    to: "to-emerald-deep",
    accent: "#D9BE8F",
  },
  {
    title: "Kurtis",
    desc: "Everyday elegance in handloom cotton & chanderi",
    from: "from-royal",
    to: "to-royal-deep",
    accent: "#C9A984",
  },
  {
    title: "Designer Blouses",
    desc: "Mirror-work and cutdana detailing",
    from: "from-antiquegold",
    to: "to-maroon",
    accent: "#FAF6EF",
  },
  {
    title: "Festive Wear",
    desc: "Statement silhouettes for celebration",
    from: "from-sandstone",
    to: "to-antiquegold",
    accent: "#3D0714",
  },
  {
    title: "Artisan Embroidery",
    desc: "Zardozi, aari & gota-patti, made to order",
    from: "from-royal-deep",
    to: "to-maroon-deep",
    accent: "#D9BE8F",
  },
];

function CollectionCard({
  title,
  desc,
  from,
  to,
  accent,
  index,
}: (typeof CATEGORIES)[number] & { index: number }) {
  return (
    <motion.a
      href="#footer"
      variants={fadeUp}
      whileHover="hover"
      className="group relative block aspect-[3/4] overflow-hidden rounded-sm"
    >
      <motion.div
        variants={{ hover: { scale: 1.08, rotate: -0.6 } }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className={`absolute inset-0 bg-gradient-to-br ${from} ${to}`}
      >
        <MotifPattern id={`motif-${index}`} color={accent} />
      </motion.div>

      {/* shimmer sweep */}
      <motion.div
        variants={{
          hover: { x: "160%" },
        }}
        initial={{ x: "-160%" }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
        className="absolute inset-y-0 -left-1/2 w-1/2 bg-shimmer"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
        <p className="font-body text-[0.62rem] uppercase tracking-widest2 text-ivory/60">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 font-display text-2xl font-light text-ivory md:text-3xl">
          {title}
        </h3>
        <p className="mt-2 max-w-[85%] font-body text-xs font-light leading-relaxed text-ivory/70">
          {desc}
        </p>
        <motion.span
          variants={{ hover: { opacity: 1, x: 0 } }}
          initial={{ opacity: 0, x: -8 }}
          transition={{ duration: 0.5 }}
          className="mt-4 inline-block font-body text-[0.65rem] uppercase tracking-widest text-champagne"
        >
          View Collection &rarr;
        </motion.span>
      </div>

      <div className="absolute inset-0 border border-ivory/0 transition-colors duration-700 ease-cinematic group-hover:border-ivory/25" />
    </motion.a>
  );
}

export function Collections() {
  return (
    <section id="collections" className="bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <RevealGroup className="mx-auto mb-16 max-w-2xl text-center md:mb-24">
          <RevealItem
            as={motion.span}
            className="mb-6 inline-block font-body text-[0.68rem] uppercase tracking-widest2 text-antiquegold"
          >
            The Collections
          </RevealItem>
          <RevealItem
            as={motion.h2}
            className="text-balance font-display text-4xl font-light leading-tight text-ivory sm:text-5xl md:text-6xl"
          >
            Every Piece, A{" "}
            <span className="italic text-champagne">Handcrafted Story</span>
          </RevealItem>
        </RevealGroup>

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={defaultViewport}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {CATEGORIES.map((cat, i) => (
            <CollectionCard key={cat.title} {...cat} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
