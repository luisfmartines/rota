"use client";

import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  useReducedMotion,
} from "motion/react";
import type { ReactNode } from "react";

/**
 * Regra única de movimento do site: 200 ms, sem mola. Os componentes não
 * definem `transition` próprio, para que esta regra sempre valha.
 */
export function Movimento({ children }: { children: ReactNode }) {
  const reduzir = useReducedMotion();

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig
        reducedMotion="user"
        // O reducedMotion só desliga transforms; a duração zero cobre também
        // altura, opacidade e recortes.
        transition={
          reduzir
            ? { duration: 0 }
            : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
        }
      >
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
