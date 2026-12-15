import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página não encontrada | Rota" };

export default function NaoEncontrada() {
  return (
    <main
      id="conteudo"
      tabIndex={-1}
      className="mx-auto w-full max-w-[880px] flex-1 px-5 pt-16 pb-24 sm:pt-28"
    >
      <h1 className="text-[clamp(2.25rem,7vw,4rem)] leading-[1.1] font-bold tracking-[-0.03em] text-balance">
        Página não encontrada
      </h1>
      <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-texto-suave">
        O endereço pode estar errado ou a página ainda não existe. No Início
        você encontra todas as trilhas.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex min-h-12 items-center justify-center rounded bg-destaque px-6 font-bold text-fundo hover:bg-texto"
      >
        Ir para o Início
      </Link>
    </main>
  );
}
