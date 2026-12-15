import type { Topico, Trilha } from "../tipos";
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

export function contarTopicos(trilha: Trilha): number {
  return trilha.fases.reduce((total, fase) => total + fase.topicos.length, 0);
}
