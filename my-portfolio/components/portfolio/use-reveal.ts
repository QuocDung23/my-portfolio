"use client";

import type { MotionProps } from "motion/react";
import { useSyncExternalStore } from "react";
import { revealHideTransition, revealTransition } from "./animations";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const preference = window.matchMedia(query);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

// CSS handles reduced motion until the first client snapshot after hydration.
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

type RevealOptions = {
  delay?: number;
  x?: number;
  y?: number;
  scale?: number;
};

export function useReveal() {
  const reduced = useReducedMotion();

  return function reveal(
    { delay = 0, x = 0, y = 32, scale = 1 }: RevealOptions = {},
  ): MotionProps & { "data-reveal": string } {
    if (reduced) return { "data-reveal": "", initial: false };

    return {
      "data-reveal": "",
      initial: { opacity: 0, x, y, scale },
      animate: { opacity: 0, x, y, scale, transition: revealHideTransition },
      whileInView: { opacity: 1, x: 0, y: 0, scale: 1, transition: revealTransition(delay) },
      viewport: { once: false, amount: "some" },
    };
  };
}
