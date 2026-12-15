"use client";

import * as m from "motion/react-m";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { topicoFeito } from "@/progresso/armazenamento";
import { useProgresso } from "@/progresso/useProgresso";
import { LinhaFase, LinhaFeita } from "./LinhaFase";

type Props = {
  id: string;
  titulo: string;
  trilhaId: string;
  /** Na ordem da fase: a linha enche até o último feito. */
  idsDaFase: string[];
  children: ReactNode;
};

export function TopicoExpansivel({
  id,
  titulo,
  trilhaId,
  idsDaFase,
  children,
}: Props) {
  const { progresso, marcarTopico, desmarcarTopico } = useProgresso();
  const feito = topicoFeito(progresso, trilhaId, id);
  const ultimoFeito = idsDaFase.findLastIndex((topicoId) =>
    topicoFeito(progresso, trilhaId, topicoId),
  );
  const posicao = idsDaFase.indexOf(id);

  const [aberto, setAberto] = useState(false);
  const item = useRef<HTMLLIElement>(null);
  const veioPelaAncora = useRef(false);
  const idPainel = `${id}-conteudo`;

  // Com #id na URL, abre este tópico e rola até ele.
  useEffect(() => {
    let quadro = 0;

    function abrirPelaAncora() {
      if (window.location.hash !== `#${id}`) return;
      quadro = requestAnimationFrame(() => {
        veioPelaAncora.current = true;
        flushSync(() => setAberto(true));
        item.current?.scrollIntoView();
      });
    }

    abrirPelaAncora();
    window.addEventListener("hashchange", abrirPelaAncora);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("hashchange", abrirPelaAncora);
    };
  }, [id]);

  function alternarFeito() {
    if (feito) desmarcarTopico(trilhaId, id);
    else marcarTopico(trilhaId, id);
  }

  // No fim da página, só há espaço para rolar depois que o painel cresce.
  function aoTerminarAnimacao() {
    if (!veioPelaAncora.current) return;
    veioPelaAncora.current = false;
    // Com duração zero, o aviso chega antes de a altura nova ser aplicada.
    requestAnimationFrame(() => item.current?.scrollIntoView());
  }

  return (
    <li
      ref={item}
      id={id}
      className="relative flex gap-x-2 sm:gap-x-4"
    >
      <LinhaFase className="inset-y-0" />
      <LinhaFeita
        ateCheckbox={posicao <= ultimoFeito}
        ateOFim={posicao < ultimoFeito}
      />
      <label className="relative flex h-14 w-11 shrink-0 cursor-pointer items-center justify-center">
        <input
          type="checkbox"
          checked={feito}
          onChange={alternarFeito}
          // Nativamente, só Espaço marca um checkbox.
          onKeyDown={(evento) => {
            if (evento.key !== "Enter" || evento.repeat) return;
            evento.preventDefault();
            alternarFeito();
          }}
          aria-label={`Marcar como feito: ${titulo}`}
          className="size-6 cursor-pointer appearance-none rounded border-2 border-texto-suave bg-fundo ring-4 ring-fundo checked:border-destaque checked:bg-destaque hover:border-destaque motion-safe:transition-colors motion-safe:duration-150"
        />
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="pointer-events-none absolute size-4 text-fundo"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <m.path
            d="m3 8.5 3.5 3.5L13 4.5"
            initial={false}
            animate={{ pathLength: feito ? 1 : 0, opacity: feito ? 1 : 0 }}
          />
        </svg>
      </label>
      <div className="min-w-0 flex-1 border-b border-borda">
        <h3>
          <button
            type="button"
            aria-expanded={aberto}
            aria-controls={idPainel}
            onClick={() => setAberto(!aberto)}
            className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-x-4 py-2 text-left text-lg font-medium hover:text-destaque"
          >
            {titulo}
            <svg
              viewBox="0 0 16 16"
              aria-hidden="true"
              className={`size-4 shrink-0 text-texto-suave motion-safe:transition-transform motion-safe:duration-200 ${aberto ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m3 6 5 5 5-5" />
            </svg>
          </button>
        </h3>
        {/* Fechado, o visibility tira o conteúdo do Tab e do leitor de tela.
            A margem negativa evita cortar o contorno de foco dos links. */}
        <m.div
          id={idPainel}
          initial={false}
          animate={
            aberto
              ? { height: "auto", opacity: 1, visibility: "visible" }
              : {
                  height: 0,
                  opacity: 0,
                  transitionEnd: { visibility: "hidden" },
                }
          }
          onAnimationComplete={aoTerminarAnimacao}
          className="-mx-2 overflow-hidden px-2"
        >
          <div className="pt-2 pb-10">{children}</div>
        </m.div>
      </div>
    </li>
  );
}
