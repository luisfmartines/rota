import type { ReactNode } from "react";

type Props = {
  titulo: string;
  /** Fica escondida até a pessoa pedir. */
  dica?: ReactNode;
  children: ReactNode;
};

export function Exercicio({ titulo, dica, children }: Props) {
  return (
    <div className="mt-10 rounded-lg bg-superficie p-5 sm:p-8">
      <p className="text-sm font-bold text-destaque">EXERCÍCIO</p>
      <h3 className="mt-2 text-xl font-bold tracking-tight text-balance">
        {titulo}
      </h3>
      <div className="mt-3 [&>:first-child]:mt-0">{children}</div>
      {dica && (
        <details className="mt-4">
          <summary className="min-h-11 cursor-pointer py-2.5 font-bold hover:text-destaque">
            Ver dica
          </summary>
          <div className="pt-1 leading-relaxed text-texto-suave">{dica}</div>
        </details>
      )}
    </div>
  );
}
