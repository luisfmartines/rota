import Link from "next/link";
import { getTrilhas } from "@/conteudo/trilhas";
import { LinksNavegacao } from "./LinksNavegacao";
import { URL_REPOSITORIO } from "./repositorio";

export function Cabecalho() {
  // Não existe página /roadmaps: o link abre a primeira trilha.
  const [primeiraTrilha] = getTrilhas();

  return (
    <header className="sticky top-0 z-10 border-b border-borda bg-fundo">
      <div className="mx-auto flex h-16 w-full max-w-[880px] items-center justify-between px-5">
        <Link
          href="/"
          className="flex min-h-11 min-w-11 items-center text-xl font-bold tracking-tight"
        >
          Rota
        </Link>
        <nav aria-label="Principal" className="-mr-3 flex items-center">
          <LinksNavegacao
            itens={[
              {
                rotulo: "Roadmaps",
                href: `/roadmaps/${primeiraTrilha.id}`,
                secao: "/roadmaps",
              },
              { rotulo: "Aulas", href: "/aulas", secao: "/aulas" },
            ]}
          />
          <a
            href={URL_REPOSITORIO}
            aria-label="Ver código no GitHub"
            className="group relative flex size-11 items-center justify-center text-texto-suave hover:text-texto"
          >
            <svg
              viewBox="0 0 16 16"
              className="size-5"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-full right-0 hidden rounded border border-borda bg-superficie px-3 py-2 text-sm whitespace-nowrap text-texto group-hover:block group-focus-visible:block"
            >
              Ver código no GitHub
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
