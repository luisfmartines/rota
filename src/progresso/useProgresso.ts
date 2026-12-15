"use client";

import { useSyncExternalStore } from "react";
import {
  CHAVE_PROGRESSO,
  PROGRESSO_VAZIO,
  desmarcarAula,
  desmarcarTopico,
  gravar,
  ler,
  limparTrilha,
  marcarAula,
  marcarTopico,
  type Progresso,
} from "./armazenamento";

// Um estado por aba, dividido entre todos os componentes que usam o hook.
let atual: Progresso | undefined;
const ouvintes = new Set<() => void>();

function avisar() {
  ouvintes.forEach((ouvinte) => ouvinte());
}

function aoMudarEmOutraAba(evento: StorageEvent) {
  // key === null: o localStorage inteiro foi limpo.
  if (evento.key !== CHAVE_PROGRESSO && evento.key !== null) return;
  atual = ler() ?? atual;
  avisar();
}

function assinar(ouvinte: () => void) {
  if (ouvintes.size === 0) {
    // Sem ninguém ouvindo, mudanças de outras abas podem ter passado.
    atual = ler() ?? atual;
    window.addEventListener("storage", aoMudarEmOutraAba);
  }
  ouvintes.add(ouvinte);

  return () => {
    ouvintes.delete(ouvinte);
    if (ouvintes.size === 0) {
      window.removeEventListener("storage", aoMudarEmOutraAba);
    }
  };
}

function lerAtual(): Progresso {
  atual ??= ler() ?? PROGRESSO_VAZIO;
  return atual;
}

function atualizar(mudar: (progresso: Progresso) => Progresso) {
  // Relê antes de gravar para não apagar o que outra aba acabou de salvar.
  atual = mudar(ler() ?? lerAtual());
  gravar(atual);
  avisar();
}

const agora = () => new Date().toISOString();

const acoes = {
  marcarTopico: (trilhaId: string, topicoId: string) =>
    atualizar((p) => marcarTopico(p, trilhaId, topicoId, agora())),
  desmarcarTopico: (trilhaId: string, topicoId: string) =>
    atualizar((p) => desmarcarTopico(p, trilhaId, topicoId)),
  marcarAula: (trilhaId: string, topicoId: string, aulaSlug: string) =>
    atualizar((p) => marcarAula(p, trilhaId, topicoId, aulaSlug, agora())),
  desmarcarAula: (trilhaId: string, topicoId: string, aulaSlug: string) =>
    atualizar((p) => desmarcarAula(p, trilhaId, topicoId, aulaSlug)),
  limparTrilha: (trilhaId: string) =>
    atualizar((p) => limparTrilha(p, trilhaId)),
};

/**
 * No servidor e na hidratação o progresso é vazio; o que está salvo entra
 * logo depois de montar.
 */
export function useProgresso() {
  const progresso = useSyncExternalStore(
    assinar,
    lerAtual,
    () => PROGRESSO_VAZIO,
  );
  return { progresso, ...acoes };
}
