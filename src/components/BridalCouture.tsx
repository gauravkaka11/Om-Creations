import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { RevealGroup, RevealItem } from "./Reveal";
import { MotifPattern } from "./MotifPattern";

/** Art-directed portrait panel standing in for bridal campaign photography. */
function BridalPortrait() {
  return (
    <div className="relative h-full w-full bg-gradient-to-b from-maroon via-maroon-deep to-ink">
      <MotifPattern id="bridal-motif" color="#D9BE8F" />
      <svg viewBox="0 0 600 800" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax slice">
        <defs>
          <radialGradient id="haloGold" cx="50%" cy="30%" r="45%">
            <stop offset="0%" stopColor="#F3D9A4" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#F3D9A4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lehengaBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#AD8A4E" />
            <stop offset="60%" stopColor="#5C0E1F" />
            <stop offset="100%" stopColor="#3D0714" />
          </linearGradient>
        </defs>
        <rect width="600" height="800" fill="url(#haloGold)" />
        {/* silhouette suggestion of a bridal lehenga silhouette */}
        <ellipse cx="300" cy="230" rx="70" ry="90" fill="#1B1712" opacity="0.85" />
        <path
          d="M 190 300 C 150 420 120 620 150 780 L 450 780 C 480 620 450 420 410 300
             C 380 340 220 340 190 300 Z"
          fill="url(#lehengaBody)"
        />
        <path
          d="M 190 300 C 150 420 120 620 150 780"
          fill="none"
          stroke="#F3D9A4"
          strokeWidth="2"
          opacity="0.5"
        />
        <path
          d="M 410 300 C 450 420 480 620 450 780"
          fill="none"
          stroke="#F3D9A4"
          strokeWidth="2"
          opacity="0.5"
        />
        {Array.from({ length: 30 }).map((_, i) => (
          <circle
            key={i}
            cx={200 + ((i * 37) % 200)}
            cy={340 + ((i * 61) % 400)}
            r="1.8"
            fill="#F3D9A4"
            opacity={0.6}
          />
        ))}
      </svg>
    </div>
  );
}

export function BridalCouture() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1.32]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="bridal" ref={ref} className="relative overflow-hidden bg-ink">
      <div className="mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-2">
        <div className="relative h-[70vh] overflow-hidden md:h-[110vh]">
          <motion.div style={{ scale: imgScale, y: imgY }} className="h-full w-full">
            <BridalPortrait />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent md:bg-gradient-to-r" />
        </div>

        <div className="flex items-center px-6 py-20 md:px-16 md:py-0">
          <RevealGroup>
            <RevealItem
              as={motion.span}
              className="mb-6 inline-block font-body text-[0.68rem] uppercase tracking-widest2 text-antiquegold"
            >
              Bridal Couture
            </RevealItem>
            <RevealItem
              as={motion.h2}
              className="text-balance font-display text-4xl font-light leading-tight text-ivory sm:text-5xl md:text-6xl"
            >
              A Bridal Lehenga <span className="italic text-champagne">Fit for Legacy</span>
            </RevealItem>
            <RevealItem
              as={motion.p}
              className="mt-8 max-w-md font-body text-sm font-light leading-loose text-ivory/70"
            >
              From the first sketch to the final zardozi stitch, our bridal
              couture is built across 400+ hours of hand embellishment —
              fitted in three private sittings, finished with hand-tied
              tassels and a dupatta that moves like silk should.
            </RevealItem>
            <RevealItem as={motion.div} className="mt-10">
              <a
                href="#footer"
                className="inline-block rounded-full bg-champagne px-8 py-3 font-body text-xs uppercase tracking-widest text-ink transition-all duration-500 ease-cinematic hover:bg-ivory hover:shadow-gold"
              >
                Request a Private Consultation
              </a>
            </RevealItem>
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
