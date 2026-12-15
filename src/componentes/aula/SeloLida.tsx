"use client";

import { aulaLida } from "@/progresso/armazenamento";
import { useProgresso } from "@/progresso/useProgresso";

type Props = { trilhaId: string; topicoId: string; slug: string };

/** Ocupa sempre o mesmo espaço, para a lista não pular quando o ✓ aparece. */
export function SeloLida({ trilhaId, topicoId, slug }: Props) {
  const { progresso } = useProgresso();

  return (
    <span className="inline-block w-5 shrink-0 font-bold text-sucesso">
      {aulaLida(progresso, trilhaId, topicoId, slug) && (
        <>
          <span aria-hidden="true">✓</span>
          <span className="sr-only">Lida: </span>
        </>
      )}
    </span>
  );
}
