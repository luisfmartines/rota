"use client";

import { contarFeitos, type TrilhaResumida } from "@/progresso/armazenamento";
import { useProgresso } from "@/progresso/useProgresso";

type Props = { trilhaId: string; fase: TrilhaResumida["fases"][number] };

export function ContadorFase({ trilhaId, fase }: Props) {
  const { progresso } = useProgresso();
  const feitos = contarFeitos({ id: trilhaId, fases: [fase] }, progresso);

  return (
    <p className="shrink-0 text-texto-suave tabular-nums">
      {feitos} de {fase.topicos.length}
      <span className="sr-only"> tópicos feitos</span>
    </p>
  );
}
