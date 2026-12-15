import Link from "next/link";
import { SeloLida } from "@/componentes/aula/SeloLida";
import { TrilhaCard } from "@/componentes/roadmap/TrilhaCard";
import { getAulas, getAulasRecentes, urlDaAula } from "@/conteudo/aulas";
import { getTopico, getTrilhas } from "@/conteudo/trilhas";

export default function Inicio() {
  const aulas = getAulas();
  const aulasRecentes = getAulasRecentes(3);

  return (
    <main
      id="conteudo"
      tabIndex={-1}
      className="mx-auto w-full max-w-[880px] flex-1 px-5 pt-16 pb-24 sm:pt-28 sm:pb-36"
    >
      <h1 className="text-[clamp(2.5rem,9vw,5.25rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance">
        Meu caminho até uma vaga remota internacional.
      </h1>
      <p className="mt-8 max-w-[48ch] text-lg leading-relaxed text-texto-suave sm:text-xl sm:leading-relaxed">
        Siga o mesmo roadmap, marque o que já estudou e leia as aulas conforme
        elas saem.
      </p>

      <section aria-labelledby="trilhas" className="mt-20 sm:mt-28">
        <h2 id="trilhas" className="sr-only">
          Trilhas
        </h2>
        <ul className="grid gap-6">
          {getTrilhas().map((trilha) => (
            <li key={trilha.id}>
              <TrilhaCard
                trilha={trilha}
                totalAulas={
                  aulas.filter((aula) => aula.trilha === trilha.id).length
                }
              />
            </li>
          ))}
        </ul>
      </section>

      {aulasRecentes.length > 0 && (
        <section aria-labelledby="aulas-recentes" className="mt-20 sm:mt-28">
          <h2
            id="aulas-recentes"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Aulas recentes
          </h2>
          <ul className="mt-6 divide-y divide-borda">
            {aulasRecentes.map((aula) => (
              <li key={urlDaAula(aula)}>
                <Link
                  href={urlDaAula(aula)}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 hover:text-destaque"
                >
                  <span className="flex items-baseline gap-x-2">
                    <SeloLida
                      trilhaId={aula.trilha}
                      topicoId={aula.topico}
                      slug={aula.slug}
                    />
                    <span className="font-bold">{aula.titulo}</span>
                  </span>
                  <span className="flex flex-wrap gap-x-4 text-texto-suave">
                    <span>{getTopico(aula.trilha, aula.topico)?.titulo}</span>
                    {aula.duracaoMin && <span>{aula.duracaoMin} min</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/aulas"
            className="mt-4 inline-flex min-h-11 items-center underline decoration-destaque decoration-2 underline-offset-4"
          >
            Ver todas as aulas
          </Link>
        </section>
      )}
    </main>
  );
}
