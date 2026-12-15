"use client";

import * as m from "motion/react-m";

const TRACEJADO =
  "absolute left-5 w-1 bg-[repeating-linear-gradient(to_bottom,currentColor_0_10px,transparent_10px_16px)]";

/** Trecho da linha tracejada da fase. O pai precisa ser `relative`. */
export function LinhaFase({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`${TRACEJADO} text-borda ${className}`}
    />
  );
}

type Props = { ateCheckbox: boolean; ateOFim: boolean };

/**
 * Parte acesa da linha, em dois trechos: do topo ao centro do checkbox
 * (28 px) e dali ao fim do tópico. Enche por recorte, sem deformar os traços.
 */
export function LinhaFeita({ ateCheckbox, ateOFim }: Props) {
  return (
    <>
      <m.span
        aria-hidden="true"
        initial={false}
        animate={{
          clipPath: ateCheckbox ? "inset(0px 0px 0% 0px)" : "inset(0px 0px 100% 0px)",
        }}
        className={`${TRACEJADO} top-0 h-7 text-destaque`}
      />
      <m.span
        aria-hidden="true"
        initial={false}
        animate={{
          clipPath: ateOFim ? "inset(28px 0px 0% 0px)" : "inset(28px 0px 100% 0px)",
        }}
        className={`${TRACEJADO} inset-y-0 text-destaque`}
      />
    </>
  );
}
