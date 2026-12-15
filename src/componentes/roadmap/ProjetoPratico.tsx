import type { Fase } from "@/conteudo/tipos";
import { LinhaFase } from "./LinhaFase";

export function ProjetoPratico({ projeto }: { projeto: Fase["projeto"] }) {
  return (
    <div className="relative flex gap-x-2 pt-6 sm:gap-x-4">
      <LinhaFase className="top-0 h-11" />
      {/* Placa de sinalização: marca a chegada da fase. */}
      <span
        aria-hidden="true"
        className="relative flex h-16 w-11 shrink-0 items-center justify-center"
      >
        <span className="size-5 rotate-45 rounded-[3px] bg-destaque" />
      </span>
      <div className="min-w-0 flex-1 rounded-lg bg-superficie p-5 sm:p-8">
        <p className="text-sm font-bold text-destaque">PROJETO PRÁTICO</p>
        <h3 className="mt-2 text-xl font-bold tracking-tight text-balance">
          {projeto.titulo}
        </h3>
        <p className="mt-3 max-w-[60ch] leading-relaxed text-texto-suave">
          {projeto.descricao}
        </p>
      </div>
    </div>
  );
}
