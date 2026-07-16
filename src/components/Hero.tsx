import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cinematic } from "../lib/motion";

/**
 * Stylised golden-hour haveli scene built from layered gradients + SVG.
 * Placeholder art direction for real campaign photography (model in a
 * haveli courtyard wearing bridal lehenga) — swap the <HaveliScene />
 * layer for a photograph/video plate when available.
 */
function HaveliScene() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id="archGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#AD8A4E" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#5C0E1F" stopOpacity="0.65" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="38%" r="55%">
          <stop offset="0%" stopColor="#F3D9A4" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#D9BE8F" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#D9BE8F" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width="1600" height="900" fill="url(#sunGlow)" />

      {/* distant haveli silhouette row */}
      {Array.from({ length: 7 }).map((_, i) => {
        const w = 220;
        const x = i * (w - 10) - 60;
        return (
          <g key={i} opacity={0.55 + (i % 2) * 0.15}>
            <rect x={x} y={520} width={w} height={380} fill="#1B1712" opacity={0.25} />
            <path
              d={`M ${x} 560 Q ${x + w / 2} 470 ${x + w} 560 L ${x + w} 900 L ${x} 900 Z`}
              fill="url(#archGold)"
              opacity={0.5}
            />
            <ellipse cx={x + w / 2} cy={620} rx={38} ry={54} fill="#1B1712" opacity={0.35} />
          </g>
        );
      })}

      {/* foreground jharokha arch frame */}
      <path
        d="M 120 900 L 120 360 Q 120 220 320 200 Q 520 220 520 360 L 520 900 Z
           M 1080 900 L 1080 360 Q 1080 220 1280 200 Q 1480 220 1480 360 L 1480 900 Z"
        fill="#1B1712"
        fillOpacity="0.88"
      />
      <path
        d="M 150 900 L 150 380 Q 150 250 320 232 Q 490 250 490 380 L 490 900 Z"
        fill="none"
        stroke="#D9BE8F"
        strokeOpacity="0.5"
        strokeWidth="2"
      />
      <path
        d="M 1110 900 L 1110 380 Q 1110 250 1280 232 Q 1450 250 1450 380 L 1450 900 Z"
        fill="none"
        stroke="#D9BE8F"
        strokeOpacity="0.5"
        strokeWidth="2"
      />
    </svg>
  );
}

function SilkDrape() {
  return (
    <svg
      viewBox="0 0 900 1000"
      className="h-full w-full"
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        <linearGradient id="silk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F3D9A4" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#AD8A4E" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#5C0E1F" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <motion.path
        d="M 420 120 C 300 260 250 420 320 560 C 380 680 300 800 200 920
           C 380 900 480 780 460 620 C 500 760 620 860 760 880
           C 660 740 640 580 560 460 C 640 380 640 240 560 120
           C 500 200 460 220 420 120 Z"
        fill="url(#silk)"
        style={{ transformOrigin: "420px 120px" }}
        animate={{
          rotate: [0, 2.2, -1.4, 0],
          skewX: [0, 1.6, -1, 0],
          x: [0, 10, -6, 0],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const drapeY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-royal-deep"
    >
      {/* golden-hour sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-royal-deep via-maroon/70 to-antiquegold/40" />

      <motion.div
        style={{ y: sceneY, scale: sceneScale }}
        className="absolute inset-0"
      >
        <HaveliScene />
      </motion.div>

      <motion.div
        style={{ y: drapeY }}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-10 mx-auto max-w-3xl opacity-70 mix-blend-screen"
      >
        <SilkDrape />
      </motion.div>

      {/* vignette + grain */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.55)_100%)]" />

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: cinematic, delay: 0.4 }}
          className="mb-6 font-body text-[0.68rem] uppercase tracking-widest2 text-champagne"
        >
          Handcrafted Bridal &amp; Ethnic Couture
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease: cinematic, delay: 0.6 }}
          className="text-balance font-display text-5xl font-light leading-[1.08] text-ivory sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Where Heritage
          <br />
          <span className="italic text-champagne">Becomes Heirloom</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: cinematic, delay: 0.9 }}
          className="mt-8 max-w-xl text-balance font-body text-sm font-light leading-relaxed text-ivory/80 sm:text-base"
        >
          Every lehenga, saree and blouse is hand-embroidered by master
          artisans — zari, mirror work and thread-work carried across
          generations, cut for the bride of today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: cinematic, delay: 1.15 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#collections"
            className="rounded-full bg-champagne px-8 py-3 font-body text-xs uppercase tracking-widest text-ink transition-all duration-500 ease-cinematic hover:bg-ivory hover:shadow-gold"
          >
            Explore the Collection
          </a>
          <a
            href="#bridal"
            className="rounded-full border border-ivory/40 px-8 py-3 font-body text-xs uppercase tracking-widest text-ivory transition-all duration-500 ease-cinematic hover:border-ivory hover:bg-ivory/10"
          >
            Bridal Couture
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-2 text-ivory/70"
      >
        <span className="font-body text-[0.6rem] uppercase tracking-widest2">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-gradient-to-b from-ivory/80 to-transparent"
        />
      </motion.div>
    </section>
  );
}
