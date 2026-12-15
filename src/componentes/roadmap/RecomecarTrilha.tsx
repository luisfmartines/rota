"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useProgresso } from "@/progresso/useProgresso";

export function RecomecarTrilha({ trilhaId }: { trilhaId: string }) {
  const { limparTrilha } = useProgresso();
  const [confirmando, setConfirmando] = useState(false);
  const botaoRecomecar = useRef<HTMLButtonElement>(null);
  const botaoCancelar = useRef<HTMLButtonElement>(null);

  // O botão clicado some da tela, então o foco vai para o que entra no lugar.
  function perguntar() {
    flushSync(() => setConfirmando(true));
    botaoCancelar.current?.focus();
  }

  function fechar() {
    flushSync(() => setConfirmando(false));
    botaoRecomecar.current?.focus();
  }

  if (!confirmando) {
    return (
      <button
        ref={botaoRecomecar}
        type="button"
        onClick={perguntar}
        className="min-h-11 cursor-pointer text-texto-suave underline decoration-borda underline-offset-4 hover:text-texto hover:decoration-destaque"
      >
        Recomeçar trilha
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-labelledby="pergunta-recomecar"
      onKeyDown={(evento) => {
        if (evento.key === "Escape") fechar();
      }}
      className="flex flex-wrap items-center justify-end gap-x-6"
    >
      <p id="pergunta-recomecar">Apagar o progresso desta trilha?</p>
      <div className="flex gap-x-6">
        <button
          type="button"
          onClick={() => {
            limparTrilha(trilhaId);
            fechar();
          }}
          className="min-h-11 cursor-pointer font-bold text-perigo underline underline-offset-4 hover:text-texto"
        >
          Apagar
        </button>
        <button
          ref={botaoCancelar}
          type="button"
          onClick={fechar}
          className="min-h-11 cursor-pointer underline decoration-borda underline-offset-4 hover:decoration-destaque"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
