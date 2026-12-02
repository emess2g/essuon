import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Small, once-per-visit scroll reveal. Keeps movement restrained and
 * disables entrance motion for visitors who prefer reduced motion.
 */
export default function Reveal({ children, className = "", delay = 0, amount = 0.16 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: reduceMotion ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
