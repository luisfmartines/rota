import type { ReactNode } from "react";

const TIPOS = {
  dica: { rotulo: "Dica", cor: "text-sucesso" },
  atencao: { rotulo: "Atenção", cor: "text-destaque" },
};

type Props = { tipo?: keyof typeof TIPOS; children: ReactNode };

export function Nota({ tipo = "dica", children }: Props) {
  const { rotulo, cor } = TIPOS[tipo];

  return (
    <aside className="mt-8 rounded-lg border border-borda p-5">
      <p className={`font-bold ${cor}`}>{rotulo}</p>
      <div className="mt-2 [&>:first-child]:mt-0">{children}</div>
    </aside>
  );
}
