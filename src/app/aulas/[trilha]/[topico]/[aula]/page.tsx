import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarcarLida } from "@/componentes/aula/MarcarLida";
import {
  anteriorEProxima,
  getAula,
  getAulas,
  urlDaAula,
} from "@/conteudo/aulas";
import { getTextoDaAula } from "@/conteudo/textoDaAula";
import { getTopico, getTrilha } from "@/conteudo/trilhas";

type Props = PageProps<"/aulas/[trilha]/[topico]/[aula]">;

// As aulas são lidas do disco no build; fora da lista, é 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAulas().map(({ trilha, topico, slug }) => ({
    trilha,
    topico,
    aula: slug,
  }));
}

async function buscar(params: Props["params"]) {
  const { trilha: trilhaId, topico: topicoId, aula: slug } = await params;
  const trilha = getTrilha(trilhaId);
  const topico = getTopico(trilhaId, topicoId);
  const aula = getAula(trilhaId, topicoId, slug);
  if (!trilha || !topico || !aula) notFound();

  return { trilha, topico, aula };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { aula } = await buscar(params);
  return { title: `${aula.titulo} | Rota`, description: aula.resumo };
}

export default async function PaginaAula({ params }: Props) {
  const { trilha, topico, aula } = await buscar(params);
  const Texto = await getTextoDaAula(aula);
  const { anterior, proxima } = anteriorEProxima(aula);
  const urlDoTopico = `/roadmaps/${trilha.id}#${topico.id}`;

  const caminho = [
    { rotulo: "Roadmaps", href: "/#trilhas" },
    { rotulo: trilha.titulo, href: `/roadmaps/${trilha.id}` },
    { rotulo: topico.titulo, href: urlDoTopico },
  ];

  return (
    <main
      id="conteudo"
      tabIndex={-1}
      className="mx-auto w-full max-w-[880px] flex-1 px-5 pt-8 pb-24 sm:pt-12"
    >
      <nav aria-label="Trilha de navegação">
        <ol className="flex flex-wrap gap-x-2 text-texto-suave">
          {caminho.map(({ rotulo, href }, indice) => (
            <li key={href} className="flex items-center gap-x-2">
              {indice > 0 && <span aria-hidden="true">›</span>}
              <Link
                href={href}
                className="flex min-h-11 items-center underline decoration-borda underline-offset-4 hover:text-texto hover:decoration-destaque"
              >
                {rotulo}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <article className="max-w-[70ch]">
        <header className="mt-6">
          <h1 className="text-[clamp(2.25rem,7vw,4rem)] leading-[1.1] font-bold tracking-[-0.03em] text-balance">
            {aula.titulo}
          </h1>
          <p className="mt-5 text-texto-suave">
            {aula.duracaoMin && `${aula.duracaoMin} min · `}
            atualizada em{" "}
            <time dateTime={aula.atualizadaEm}>
              {aula.atualizadaEm.split("-").reverse().join("/")}
            </time>
          </p>
        </header>
        <div className="mt-10">
          <Texto />
        </div>
      </article>

      <div className="mt-16">
        <MarcarLida
          trilhaId={aula.trilha}
          topicoId={aula.topico}
          slug={aula.slug}
        />
      </div>

      <div className="mt-12 border-t border-borda pt-6">
        {(anterior || proxima) && (
          <nav
            aria-label="Outras aulas"
            className="mb-6 grid gap-4 sm:grid-cols-2"
          >
            {anterior && (
              <Link href={urlDaAula(anterior)} className="group py-2">
                <span className="block text-sm text-texto-suave">
                  <span aria-hidden="true">← </span>Aula anterior
                </span>
                <span className="mt-1 block font-bold group-hover:text-destaque">
                  {anterior.titulo}
                </span>
              </Link>
            )}
            {proxima && (
              <Link
                href={urlDaAula(proxima)}
                className="group py-2 text-right sm:col-start-2"
              >
                <span className="block text-sm text-texto-suave">
                  Próxima aula<span aria-hidden="true"> →</span>
                </span>
                <span className="mt-1 block font-bold group-hover:text-destaque">
                  {proxima.titulo}
                </span>
              </Link>
            )}
          </nav>
        )}
        <Link
          href={urlDoTopico}
          className="inline-flex min-h-11 items-center underline decoration-destaque decoration-2 underline-offset-4"
        >
          Voltar ao tópico no roadmap
        </Link>
      </div>
    </main>
  );
}
