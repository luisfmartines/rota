"use client";

import { aulaLida } from "@/progresso/armazenamento";
import { useProgresso } from "@/progresso/useProgresso";

type Props = { trilhaId: string; topicoId: string; slug: string };

export function MarcarLida({ trilhaId, topicoId, slug }: Props) {
  const { progresso, marcarAula, desmarcarAula } = useProgresso();
  const lida = aulaLida(progresso, trilhaId, topicoId, slug);

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <button
        type="button"
        onClick={() =>
          (lida ? desmarcarAula : marcarAula)(trilhaId, topicoId, slug)
        }
        className={`min-h-12 w-full cursor-pointer rounded border px-6 font-bold sm:w-60 ${
          lida
            ? "border-texto-suave hover:border-destaque hover:text-destaque"
            : "border-destaque bg-destaque text-fundo hover:border-texto hover:bg-texto"
        }`}
      >
        {lida ? "Desmarcar como lida" : "Marcar como lida"}
      </button>
      {/* Altura reservada: no celular o aviso fica embaixo do botão. */}
      <p role="status" className="min-h-6 font-bold text-sucesso">
        {lida && (
          <>
            <span aria-hidden="true">✓ </span>Aula lida
          </>
        )}
      </p>
    </div>
  );
}
