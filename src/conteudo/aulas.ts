import type { AulaMeta } from "./tipos";

export type Aula = AulaMeta & { slug: string };

/** Aulas publicadas. Vazia até a leitura dos arquivos .mdx existir. */
export function getAulas(): Aula[] {
  return [];
}

/** As `limite` aulas atualizadas por último, da mais nova para a mais antiga. */
export function getAulasRecentes(limite: number): Aula[] {
  return getAulas()
    .toSorted((a, b) => b.atualizadaEm.localeCompare(a.atualizadaEm))
    .slice(0, limite);
}
