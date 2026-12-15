import { URL_REPOSITORIO } from "./repositorio";

export function Rodape() {
  return (
    <footer className="border-t border-borda text-texto-suave">
      <div className="mx-auto flex w-full max-w-[880px] flex-wrap items-center justify-between gap-x-6 px-5 py-6">
        <p>Feito por Luis</p>
        <a
          href={URL_REPOSITORIO}
          className="flex min-h-11 items-center underline decoration-borda underline-offset-4 hover:text-texto hover:decoration-destaque"
        >
          Ver código no GitHub
        </a>
      </div>
    </footer>
  );
}
