import type { Transition, Variants } from "motion/react";

/** Shared Motion presets. Components import these instead of inlining configs. */

// Scroll reveal (use-reveal.ts)
export const revealHideTransition: Transition = { duration: 0.16 };

export const revealTransition = (delay: number): Transition => ({
  delay,
  duration: 0.68,
  ease: [0.16, 1, 0.3, 1],
  opacity: { delay, duration: 0.36 },
  scale: { delay, type: "spring", stiffness: 180, damping: 19 },
});

// Site header
export const navIndicatorTransition: Transition = { type: "spring", stiffness: 420, damping: 36 };

// Projects
export const filterHighlightTransition: Transition = { duration: 0.24, ease: "easeOut" };

const dealEase = [0.18, 0.82, 0.24, 1] as const;

export const previewVariants: Variants = {
  out: { opacity: 0, transition: { duration: 0.1 } },
  dealt: { opacity: 1, y: [14, 0], transition: { duration: 0.36, ease: dealEase } },
};

export const cardVariants: Variants = {
  out: { opacity: 0, x: "-4%", scale: 0.96, transition: { duration: 0.15, ease: "easeIn" } },
  dealt: (index: number) => ({
    opacity: [0, 1],
    x: ["32%", "0%"],
    scale: [0.9, 1],
    transition: {
      delay: index * 0.11,
      delayChildren: index * 0.11 + 0.1,
      duration: 0.58,
      ease: dealEase,
      opacity: { duration: 0.24, delay: index * 0.11 },
    },
  }),
};
