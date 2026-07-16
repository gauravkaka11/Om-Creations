import { motion } from "framer-motion";
import { RevealGroup, RevealItem } from "./Reveal";
import { defaultViewport, scaleReveal } from "../lib/motion";

function ZariTexture() {
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full">
      <defs>
        <linearGradient id="zariLine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F3D9A4" />
          <stop offset="100%" stopColor="#AD8A4E" />
        </linearGradient>
      </defs>
      <rect width="300" height="300" fill="#3D0714" />
      {Array.from({ length: 18 }).map((_, i) => (
        <path
          key={i}
          d={`M ${-20 + i * 20} 320 L ${20 + i * 20} -20`}
          stroke="url(#zariLine)"
          strokeWidth="2"
          opacity={0.45}
        />
      ))}
      {Array.from({ length: 24 }).map((_, i) => (
        <circle
          key={`d-${i}`}
          cx={(i * 53) % 300}
          cy={(i * 97) % 300}
          r="1.6"
          fill="#F3D9A4"
          opacity={0.7}
        />
      ))}
    </svg>
  );
}

function MirrorTexture() {
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full">
      <rect width="300" height="300" fill="#0E4A38" />
      {Array.from({ length: 20 }).map((_, i) => {
        const cx = (i * 47) % 300;
        const cy = ((i * 83) % 300) + ((i * 13) % 20);
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r="9" fill="#122B4D" stroke="#D9BE8F" strokeWidth="1.2" />
            <circle cx={cx - 2.5} cy={cy - 2.5} r="3" fill="#FAF6EF" opacity={0.8} />
          </g>
        );
      })}
    </svg>
  );
}

function TasselTexture() {
  return (
    <svg viewBox="0 0 300 300" className="h-full w-full">
      <rect width="300" height="300" fill="#122B4D" />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 10 + i * 21;
        return (
          <motion.g
            key={i}
            animate={{ rotate: [0, i % 2 === 0 ? 3 : -3, 0] }}
            transition={{
              duration: 3.5 + (i % 4) * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: `${x}px 40px` }}
          >
            <line x1={x} y1="40" x2={x} y2="230" stroke="#D9BE8F" strokeWidth="1.6" opacity={0.7} />
            <circle cx={x} cy="240" r="5" fill="#AD8A4E" />
          </motion.g>
        );
      })}
    </svg>
  );
}

const PANELS = [
  {
    title: "Zari Embroidery",
    desc: "Real gold and silver thread, hand-couched motif by motif under natural light.",
    Texture: ZariTexture,
  },
  {
    title: "Mirror Work",
    desc: "Shisha glass set by hand, angled to catch and scatter light with every movement.",
    Texture: MirrorTexture,
  },
  {
    title: "Hand-Tied Tassels",
    desc: "Silk and metallic tassels, knotted and weighted for a natural, fluid sway.",
    Texture: TasselTexture,
  },
];

export function Craftsmanship() {
  return (
    <section id="craft" className="bg-ivory py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <RevealGroup className="mx-auto mb-16 max-w-2xl text-center md:mb-24">
          <RevealItem
            as={motion.span}
            className="mb-6 inline-block font-body text-[0.68rem] uppercase tracking-widest2 text-antiquegold"
          >
            Craftsmanship
          </RevealItem>
          <RevealItem
            as={motion.h2}
            className="text-balance font-display text-4xl font-light leading-tight text-ink sm:text-5xl md:text-6xl"
          >
            Details That Catch <span className="italic text-maroon">the Light</span>
          </RevealItem>
        </RevealGroup>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PANELS.map(({ title, desc, Texture }, i) => (
            <motion.div
              key={title}
              variants={scaleReveal}
              initial="hidden"
              whileInView="show"
              viewport={defaultViewport}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-sm shadow-soft"
            >
              <div className="relative aspect-square overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full"
                >
                  <Texture />
                </motion.div>
                <motion.div
                  initial={{ x: "-140%" }}
                  whileHover={{ x: "140%" }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                  className="absolute inset-y-0 -left-1/3 w-1/3 bg-shimmer mix-blend-overlay"
                />
              </div>
              <div className="bg-ink px-6 py-7">
                <h3 className="font-display text-xl font-light text-ivory md:text-2xl">
                  {title}
                </h3>
                <p className="mt-2 font-body text-xs font-light leading-relaxed text-ivory/65">
                  {desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
