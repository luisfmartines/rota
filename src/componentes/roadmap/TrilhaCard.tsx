import Link from "next/link";
import type { Trilha } from "@/conteudo/tipos";
import { contarTopicos, resumirTrilha } from "@/conteudo/trilhas";
import { BarraProgresso } from "./BarraProgresso";

function contar(total: number, singular: string, plural: string) {
  return `${total} ${total === 1 ? singular : plural}`;
}

type Props = { trilha: Trilha; totalAulas: number };

export function TrilhaCard({ trilha, totalAulas }: Props) {
  return (
    <article className="rounded-lg bg-superficie p-5 sm:p-10">
      <h3 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">
        {trilha.titulo}
      </h3>
      <p className="mt-3 max-w-[55ch] leading-relaxed text-texto-suave">
        {trilha.descricao}
      </p>

      <div className="mt-10">
        <BarraProgresso trilha={resumirTrilha(trilha)} />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
        <ul className="flex flex-wrap gap-x-6 gap-y-1">
          <li>{contar(trilha.fases.length, "fase", "fases")}</li>
          <li>{contar(contarTopicos(trilha), "tópico", "tópicos")}</li>
          <li>{contar(totalAulas, "aula", "aulas")}</li>
        </ul>
        <Link
          href={`/roadmaps/${trilha.id}`}
          aria-label={`Abrir roadmap: ${trilha.titulo}`}
          className="flex min-h-12 w-full items-center justify-center rounded bg-destaque px-6 font-bold text-fundo hover:bg-texto sm:w-auto"
        >
          Abrir roadmap
        </Link>
      </div>
    </article>
  );
}
