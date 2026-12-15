import Link from "next/link";
import type { Trilha } from "@/conteudo/tipos";

type Props = { trilha: Trilha; trilhas: Trilha[] };

export function CabecalhoTrilha({ trilha, trilhas }: Props) {
  return (
    <header>
      {trilhas.length > 1 && (
        <nav aria-label="Trilhas" className="mb-12 border-b border-borda">
          <ul className="flex flex-wrap gap-x-6">
            {trilhas.map(({ id, titulo }) => (
              <li key={id} className="-mb-px">
                <Link
                  href={`/roadmaps/${id}`}
                  aria-current={id === trilha.id ? "page" : undefined}
                  className="flex min-h-11 items-center border-b-2 border-transparent text-texto-suave hover:text-texto aria-[current]:border-destaque aria-[current]:text-texto"
                >
                  {titulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <h1 className="text-[clamp(2.25rem,7vw,4rem)] leading-[1.1] font-bold tracking-[-0.03em] text-balance">
        {trilha.titulo}
      </h1>
      <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-texto-suave">
        {trilha.descricao}
      </p>
    </header>
  );
}
