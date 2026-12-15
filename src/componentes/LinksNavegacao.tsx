"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = {
  rotulo: string;
  href: string;
  /** Primeiro trecho da URL que deixa o link ativo, ex.: "/aulas". */
  secao: string;
};

export function LinksNavegacao({ itens }: { itens: Item[] }) {
  const caminho = usePathname();

  return (
    <ul className="flex">
      {itens.map(({ rotulo, href, secao }) => {
        const naSecao = caminho === secao || caminho.startsWith(`${secao}/`);

        return (
          <li key={secao}>
            <Link
              href={href}
              aria-current={
                caminho === href ? "page" : naSecao ? "true" : undefined
              }
              className="flex min-h-11 items-center px-3 text-texto-suave decoration-destaque decoration-2 underline-offset-8 hover:text-texto aria-[current]:text-texto aria-[current]:underline"
            >
              {rotulo}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
