import { EntraNaTela } from "@/componentes/EntraNaTela";
import type { Fase as TipoFase } from "@/conteudo/tipos";
import { ContadorFase } from "./ContadorFase";
import { ProjetoPratico } from "./ProjetoPratico";
import { TopicoCard } from "./TopicoCard";

/*
 * Número, linha, checkboxes e o marco do projeto dividem o mesmo eixo:
 * a primeira coluna, de 44 px (w-11), em todos os componentes da fase.
 */
type Props = { trilhaId: string; fase: TipoFase };

export function Fase({ trilhaId, fase }: Props) {
  const idTitulo = `fase-${fase.numero}`;
  const topicos = fase.topicos.map(({ id }) => ({ id }));

  return (
    <EntraNaTela aria-labelledby={idTitulo}>
      <div className="flex gap-x-2 sm:gap-x-4">
        <span
          aria-hidden="true"
          className="w-11 shrink-0 text-center text-2xl leading-tight font-bold tracking-tight text-destaque tabular-nums sm:text-3xl sm:leading-tight"
        >
          {String(fase.numero).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-x-4">
            <h2
              id={idTitulo}
              className="text-2xl leading-tight font-bold tracking-tight text-balance sm:text-3xl sm:leading-tight"
            >
              <span className="sr-only">Fase {fase.numero}: </span>
              {fase.titulo}
            </h2>
            <ContadorFase trilhaId={trilhaId} fase={{ id: fase.id, topicos }} />
          </div>
          <p className="mt-2 max-w-[55ch] leading-relaxed text-texto-suave">
            {fase.descricao}
          </p>
        </div>
      </div>

      <ol className="mt-6">
        {fase.topicos.map((topico) => (
          <TopicoCard
            key={topico.id}
            topico={topico}
            trilhaId={trilhaId}
            idsDaFase={topicos.map(({ id }) => id)}
          />
        ))}
      </ol>
      <ProjetoPratico projeto={fase.projeto} />
    </EntraNaTela>
  );
}
