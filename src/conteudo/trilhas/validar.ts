import type { Trilha } from "../tipos";

/** Lança um erro com todos os problemas encontrados, o que interrompe o build. */
export function validarTrilhas(trilhas: Trilha[]): void {
  const erros: string[] = [];

  for (const trilha of trilhas) {
    const numeros = new Set<number>();
    const topicos = new Set<string>();

    for (const fase of trilha.fases) {
      if (numeros.has(fase.numero)) {
        erros.push(`${trilha.id}: número de fase repetido: ${fase.numero}`);
      }
      numeros.add(fase.numero);

      for (const topico of fase.topicos) {
        if (topicos.has(topico.id)) {
          erros.push(`${trilha.id}: id de tópico repetido: "${topico.id}"`);
        }
        topicos.add(topico.id);

        for (const recurso of topico.recursos ?? []) {
          if (recurso.status === "disponivel" && !recurso.url?.trim()) {
            erros.push(
              `${trilha.id}/${topico.id}: fonte disponível sem url: "${recurso.titulo}"`,
            );
          }
        }
      }
    }
  }

  if (erros.length > 0) {
    throw new Error(`Conteúdo das trilhas inválido:\n- ${erros.join("\n- ")}`);
  }
}
