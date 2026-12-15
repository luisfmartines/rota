import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BarraProgresso } from "@/componentes/roadmap/BarraProgresso";
import { CabecalhoTrilha } from "@/componentes/roadmap/CabecalhoTrilha";
import { Fase } from "@/componentes/roadmap/Fase";
import { RecomecarTrilha } from "@/componentes/roadmap/RecomecarTrilha";
import { getTrilha, getTrilhas, resumirTrilha } from "@/conteudo/trilhas";

type Props = PageProps<"/roadmaps/[trilha]">;

export function generateStaticParams() {
  return getTrilhas().map(({ id }) => ({ trilha: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const trilha = getTrilha((await params).trilha);
  if (!trilha) notFound();

  return { title: `${trilha.titulo} | Rota`, description: trilha.descricao };
}

export default async function PaginaTrilha({ params }: Props) {
  const trilha = getTrilha((await params).trilha);
  if (!trilha) notFound();

  return (
    <main
      id="conteudo"
      tabIndex={-1}
      className="mx-auto w-full max-w-[880px] flex-1 px-5 pt-12 pb-24 sm:pt-20"
    >
      <CabecalhoTrilha trilha={trilha} trilhas={getTrilhas()} />

      {/* Filha direta do main para ficar fixa até o fim da página; 65 px é a
          altura do Cabecalho com a borda. */}
      <div className="sticky top-[65px] z-5 mt-8 bg-fundo py-3">
        <BarraProgresso trilha={resumirTrilha(trilha)} />
      </div>

      <div className="mt-14 grid gap-24 sm:mt-20 sm:gap-32">
        {trilha.fases.map((fase) => (
          <Fase key={fase.id} trilhaId={trilha.id} fase={fase} />
        ))}
      </div>

      <div className="mt-24 flex justify-end">
        <RecomecarTrilha trilhaId={trilha.id} />
      </div>
    </main>
  );
}
