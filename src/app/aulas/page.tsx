import type { Metadata } from "next";
import Link from "next/link";
import { SeloLida } from "@/componentes/aula/SeloLida";
import { contar } from "@/componentes/contar";
import { getAulas, getAulasDoTopico, urlDaAula } from "@/conteudo/aulas";
import { getTrilhas } from "@/conteudo/trilhas";

export const metadata: Metadata = {
  title: "Aulas | Rota",
  description:
    "Todas as aulas publicadas na Rota, agrupadas por fase e tópico do roadmap.",
};

/** Só as fases e os tópicos que têm aula publicada. */
function getFasesComAulas() {
  return getTrilhas().flatMap((trilha) =>
    trilha.fases
      .map((fase) => ({
        ...fase,
        trilha,
        topicos: fase.topicos
          .map((topico) => ({
            ...topico,
            aulas: getAulasDoTopico(trilha.id, topico.id),
          }))
          .filter(({ aulas }) => aulas.length > 0),
      }))
      .filter(({ topicos }) => topicos.length > 0),
  );
}

export default function PaginaAulas() {
  const total = getAulas().length;
  const trilhas = getTrilhas();

  return (
    <main
      id="conteudo"
      tabIndex={-1}
      className="mx-auto w-full max-w-[880px] flex-1 px-5 pt-12 pb-24 sm:pt-20"
    >
      <h1 className="text-[clamp(2.25rem,7vw,4rem)] leading-[1.1] font-bold tracking-[-0.03em] text-balance">
        Aulas
      </h1>

      {total === 0 ? (
        <>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-texto-suave">
            As primeiras aulas estão a caminho.
          </p>
          <Link
            href={`/roadmaps/${trilhas[0].id}`}
            className="mt-10 inline-flex min-h-12 items-center justify-center rounded bg-destaque px-6 font-bold text-fundo hover:bg-texto"
          >
            Abrir roadmap
          </Link>
        </>
      ) : (
        <>
          <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-texto-suave">
            {contar(total, "aula publicada", "aulas publicadas")}. Novas aulas
            saem conforme eu estudo.
          </p>

          <div className="mt-14 grid gap-16 sm:mt-20">
            {getFasesComAulas().map((fase) => (
              <section
                key={`${fase.trilha.id}/${fase.id}`}
                aria-labelledby={`${fase.trilha.id}-${fase.id}`}
              >
                <h2
                  id={`${fase.trilha.id}-${fase.id}`}
                  className="flex gap-x-3 text-2xl leading-tight font-bold tracking-tight sm:text-3xl sm:leading-tight"
                >
                  <span className="text-destaque tabular-nums">
                    {String(fase.numero).padStart(2, "0")}
                  </span>
                  {fase.titulo}
                </h2>
                {trilhas.length > 1 && (
                  <p className="mt-2 text-texto-suave">{fase.trilha.titulo}</p>
                )}

                {fase.topicos.map((topico) => (
                  <div key={topico.id} className="mt-8">
                    <h3 className="text-lg font-medium text-texto-suave">
                      {topico.titulo}
                    </h3>
                    <ul className="mt-2 divide-y divide-borda border-y border-borda">
                      {topico.aulas.map((aula) => (
                        <li key={aula.slug}>
                          <Link
                            href={urlDaAula(aula)}
                            className="flex min-h-14 items-baseline gap-x-3 py-4 hover:text-destaque"
                          >
                            <SeloLida
                              trilhaId={aula.trilha}
                              topicoId={aula.topico}
                              slug={aula.slug}
                            />
                            <span className="text-texto-suave tabular-nums">
                              {String(aula.ordem).padStart(2, "0")}
                            </span>
                            <span className="min-w-0 flex-1 font-bold">
                              {aula.titulo}
                            </span>
                            {aula.duracaoMin && (
                              <span className="shrink-0 text-texto-suave">
                                {aula.duracaoMin} min
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
