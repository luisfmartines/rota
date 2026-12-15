"use client";

import { aulaLida } from "@/progresso/armazenamento";
import { useProgresso } from "@/progresso/useProgresso";

type Props = { trilhaId: string; topicoId: string; slugs: string[] };

/** Selo do tópico no roadmap: quantas das aulas dele já foram lidas. */
export function AulasLidas({ trilhaId, topicoId, slugs }: Props) {
  const { progresso } = useProgresso();
  const lidas = slugs.filter((slug) =>
    aulaLida(progresso, trilhaId, topicoId, slug),
  ).length;

  if (lidas === 0) return null;
  if (lidas < slugs.length) {
    return (
      <span className="text-texto-suave">
        {lidas} de {slugs.length} lidas
      </span>
    );
  }
  return (
    <span className="text-sucesso">
      <span aria-hidden="true">✓ </span>
      {lidas === 1 ? "Lida" : "Todas lidas"}
    </span>
  );
}
