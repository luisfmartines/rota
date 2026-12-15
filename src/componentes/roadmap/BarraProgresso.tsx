"use client";

import * as m from "motion/react-m";
import {
  porcentagem,
  topicoFeito,
  type TrilhaResumida,
} from "@/progresso/armazenamento";
import { useProgresso } from "@/progresso/useProgresso";

/**
 * Faixa de estrada: um traço por tópico, com um vão maior entre as fases.
 * Acende o traço de cada tópico feito, então também mostra onde faltam.
 */
export function BarraProgresso({ trilha }: { trilha: TrilhaResumida }) {
  const { progresso } = useProgresso();
  const valor = porcentagem(trilha, progresso);

  return (
    <div className="flex items-center gap-x-4">
      <div
        role="progressbar"
        aria-label="Progresso na trilha"
        aria-valuenow={valor}
        aria-valuemin={0}
        aria-valuemax={100}
        className="flex flex-1 gap-2 sm:gap-4"
      >
        {trilha.fases.map((fase) => (
          <div
            key={fase.id}
            className="flex gap-[3px] sm:gap-1"
            style={{ flex: `${fase.topicos.length} 1 0%` }}
          >
            {fase.topicos.map(({ id }) => (
              <span key={id} className="h-1.5 flex-1 bg-borda">
                <m.span
                  initial={false}
                  animate={{
                    scaleX: topicoFeito(progresso, trilha.id, id) ? 1 : 0,
                  }}
                  className="block h-full origin-left bg-destaque"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
      {/* Largura para "100%", para a barra não mudar de tamanho. */}
      <span
        aria-hidden="true"
        className="w-[4.5ch] text-right font-bold tabular-nums"
      >
        {valor}%
      </span>
    </div>
  );
}
