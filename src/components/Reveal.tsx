import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { defaultViewport, fadeUp, staggerContainer } from "../lib/motion";

export function RevealGroup({
  children,
  stagger = 0.16,
  className = "",
}: {
  children: ReactNode;
  stagger?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer(stagger)}
      initial="hidden"
      whileInView="show"
      viewport={defaultViewport}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className = "",
  as: Tag = motion.div,
}: {
  children: ReactNode;
  className?: string;
  as?: typeof motion.div | typeof motion.h1 | typeof motion.p | typeof motion.span;
}) {
  const Component = Tag;
  return (
    <Component variants={fadeUp} className={className}>
      {children}
    </Component>
  );
}
