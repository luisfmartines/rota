"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";

type Props = { "aria-labelledby": string; children: ReactNode };

/** Seção que surge uma única vez, ao entrar na tela. */
export function EntraNaTela({ children, ...props }: Props) {
  return (
    <m.section
      // Sem JavaScript, o <noscript> do layout deixa a seção visível.
      data-entra-na-tela=""
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      {...props}
    >
      {children}
    </m.section>
  );
}
