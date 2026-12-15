import type { Recurso } from "@/conteudo/tipos";

const ROTULOS: Record<Recurso["tipo"], string> = {
  doc: "Documentação",
  video: "Vídeo",
  curso: "Curso",
  artigo: "Artigo",
  repo: "Repositório",
  livro: "Livro",
};

export function RecursoCard({ recurso }: { recurso: Recurso }) {
  const { titulo, tipo, url, gratuito, status } = recurso;

  if (status === "planejado") {
    return (
      <div className="h-full rounded border border-dashed border-borda p-4 text-texto-suave">
        <Rotulos tipo={tipo} selo="Em breve" />
        <p className="mt-1">{titulo}</p>
      </div>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full rounded bg-superficie p-4"
    >
      <Rotulos tipo={tipo} selo={gratuito ? "Grátis" : undefined} />
      <span className="mt-1 block font-medium underline decoration-borda underline-offset-4 group-hover:decoration-destaque">
        {titulo}
        <span className="sr-only"> (abre em nova aba)</span>
      </span>
    </a>
  );
}

function Rotulos({ tipo, selo }: { tipo: Recurso["tipo"]; selo?: string }) {
  return (
    <span className="flex justify-between gap-x-4 text-sm text-texto-suave">
      <span>{ROTULOS[tipo]}</span>
      {selo && (
        <span className={selo === "Grátis" ? "text-sucesso" : undefined}>
          {selo}
        </span>
      )}
    </span>
  );
}
