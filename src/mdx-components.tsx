import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Exercicio } from "@/componentes/aula/Exercicio";
import { Nota } from "@/componentes/aula/Nota";
import { Passos } from "@/componentes/aula/Passos";

const LINK =
  "underline decoration-destaque decoration-2 underline-offset-4 hover:text-destaque";

/** Como o Markdown das aulas vira HTML, e o que elas usam sem importar. */
const componentes = {
  Nota,
  Passos,
  Exercicio,
  h2: ({ children }) => (
    <h2 className="mt-14 text-2xl font-bold tracking-tight text-balance sm:text-3xl">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-10 text-xl font-bold tracking-tight text-balance">
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="mt-5 leading-relaxed">{children}</p>,
  ul: ({ children }) => (
    <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-texto-suave">
      {children}
    </ul>
  ),
  ol: ({ children, start }) => (
    <ol start={start} className="mt-5 list-decimal space-y-2 pl-6">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="pl-1 leading-relaxed [&>p:first-child]:mt-0">{children}</li>
  ),
  a: ({ href = "", children }) =>
    /^https?:/.test(href) ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
        {children}
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    ) : (
      <Link href={href} className={LINK}>
        {children}
      </Link>
    ),
  code: ({ children }) => (
    <code className="rounded bg-superficie px-1.5 py-0.5 font-mono text-[0.9em] [font-variant-ligatures:none]">
      {children}
    </code>
  ),
  // As cores de fundo e de texto do tema do Shiki dão lugar às do site; as
  // dos trechos destacados ficam. O tabIndex permite rolar pelo teclado.
  pre: ({ children, tabIndex }) => (
    <pre
      tabIndex={tabIndex}
      className="mt-6 overflow-x-auto rounded-lg bg-superficie p-5 text-sm leading-relaxed [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[1em]"
    >
      {children}
    </pre>
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return componentes;
}
