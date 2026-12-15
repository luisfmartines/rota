import type { Topico } from "@/conteudo/tipos";
import { RecursoCard } from "./RecursoCard";
import { TopicoExpansivel } from "./TopicoExpansivel";

type Props = {
  topico: Topico;
  trilhaId: string;
  idsDaFase: string[];
};

/** Conteúdo do tópico, renderizado no servidor; só abrir/fechar é client. */
export function TopicoCard({ topico, trilhaId, idsDaFase }: Props) {
  const { id, titulo, resumo, ferramentas = [], recursos = [] } = topico;

  return (
    <TopicoExpansivel
      id={id}
      titulo={titulo}
      trilhaId={trilhaId}
      idsDaFase={idsDaFase}
    >
      <p className="max-w-[65ch] leading-relaxed">{resumo}</p>

      {ferramentas.length > 0 && (
        <>
          <h4 className="mt-6 font-bold">Ferramentas</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {ferramentas.map((ferramenta) => (
              <li
                key={ferramenta}
                className="rounded border border-borda px-3 py-1 text-sm text-texto-suave"
              >
                {ferramenta}
              </li>
            ))}
          </ul>
        </>
      )}

      {recursos.length > 0 && (
        <>
          <h4 className="mt-6 font-bold">Fontes</h4>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {recursos.map((recurso) => (
              <li key={`${recurso.tipo}/${recurso.titulo}`}>
                <RecursoCard recurso={recurso} />
              </li>
            ))}
          </ul>
        </>
      )}

      <p className="mt-6 text-texto-suave">Aulas em breve</p>
    </TopicoExpansivel>
  );
}
