import type { Topico, Trilha } from "../tipos";
import type { TrilhaResumida } from "@/progresso/armazenamento";
import { fullstackRemoto } from "./fullstack-remoto";
import { validarTrilhas } from "./validar";

export const TRILHAS: Trilha[] = [fullstackRemoto];

validarTrilhas(TRILHAS);

export function getTrilhas(): Trilha[] {
  return TRILHAS;
}

export function getTrilha(id: string): Trilha | undefined {
  return TRILHAS.find((trilha) => trilha.id === id);
}

export function getTopico(
  trilhaId: string,
  topicoId: string,
): Topico | undefined {
  return getTrilha(trilhaId)
    ?.fases.flatMap((fase) => fase.topicos)
    .find((topico) => topico.id === topicoId);
}

/** Só os ids: é o que os componentes de progresso recebem no navegador. */
export function resumirTrilha(trilha: Trilha): TrilhaResumida {
  return {
    id: trilha.id,
    fases: trilha.fases.map((fase) => ({
      id: fase.id,
      topicos: fase.topicos.map(({ id }) => ({ id })),
    })),
  };
}

export function contarTopicos(trilha: Trilha): number {
  return trilha.fases.reduce((total, fase) => total + fase.topicos.length, 0);
}
