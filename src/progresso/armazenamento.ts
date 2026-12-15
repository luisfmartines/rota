export const CHAVE_PROGRESSO = "rota:progresso:v1";
const VERSAO = 1;

export type Progresso = {
  versao: typeof VERSAO;
  /** "<trilha>/<topico>" → data ISO em que foi marcado. */
  topicos: Record<string, string>;
  /** "<trilha>/<topico>/<aula>" → data ISO em que foi lida. */
  aulas: Record<string, string>;
};

/** Só o que a contagem usa, para não mandar a trilha inteira ao navegador. */
export type TrilhaResumida = {
  id: string;
  fases: { id: string; topicos: { id: string }[] }[];
};

export const PROGRESSO_VAZIO: Progresso = {
  versao: VERSAO,
  topicos: {},
  aulas: {},
};

function ehObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === "object" && valor !== null && !Array.isArray(valor);
}

function ehRegistroDeDatas(valor: unknown): valor is Record<string, string> {
  return (
    ehObjeto(valor) &&
    Object.values(valor).every((data) => typeof data === "string")
  );
}

/** Converte o texto salvo. Qualquer coisa fora do formato vira vazio. */
export function interpretar(texto: string | null): Progresso {
  if (!texto) return PROGRESSO_VAZIO;

  try {
    const dados: unknown = JSON.parse(texto);
    if (
      ehObjeto(dados) &&
      dados.versao === VERSAO &&
      ehRegistroDeDatas(dados.topicos) &&
      ehRegistroDeDatas(dados.aulas)
    ) {
      return { versao: VERSAO, topicos: dados.topicos, aulas: dados.aulas };
    }
  } catch {
    // JSON inválido: começa vazio.
  }
  return PROGRESSO_VAZIO;
}

/** `undefined` quando o navegador bloqueia o localStorage. */
export function ler(): Progresso | undefined {
  try {
    return interpretar(window.localStorage.getItem(CHAVE_PROGRESSO));
  } catch {
    return undefined;
  }
}

export function gravar(progresso: Progresso): void {
  try {
    window.localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify(progresso));
  } catch {
    // Bloqueado ou cheio: o progresso vale só até fechar a página.
  }
}

export function topicoFeito(
  progresso: Progresso,
  trilhaId: string,
  topicoId: string,
): boolean {
  return Object.hasOwn(progresso.topicos, `${trilhaId}/${topicoId}`);
}

export function marcarTopico(
  progresso: Progresso,
  trilhaId: string,
  topicoId: string,
  data: string,
): Progresso {
  return {
    ...progresso,
    topicos: { ...progresso.topicos, [`${trilhaId}/${topicoId}`]: data },
  };
}

export function desmarcarTopico(
  progresso: Progresso,
  trilhaId: string,
  topicoId: string,
): Progresso {
  const topicos = { ...progresso.topicos };
  delete topicos[`${trilhaId}/${topicoId}`];
  return { ...progresso, topicos };
}

export function aulaLida(
  progresso: Progresso,
  trilhaId: string,
  topicoId: string,
  aulaSlug: string,
): boolean {
  return Object.hasOwn(
    progresso.aulas,
    `${trilhaId}/${topicoId}/${aulaSlug}`,
  );
}

export function marcarAula(
  progresso: Progresso,
  trilhaId: string,
  topicoId: string,
  aulaSlug: string,
  data: string,
): Progresso {
  return {
    ...progresso,
    aulas: {
      ...progresso.aulas,
      [`${trilhaId}/${topicoId}/${aulaSlug}`]: data,
    },
  };
}

export function desmarcarAula(
  progresso: Progresso,
  trilhaId: string,
  topicoId: string,
  aulaSlug: string,
): Progresso {
  const aulas = { ...progresso.aulas };
  delete aulas[`${trilhaId}/${topicoId}/${aulaSlug}`];
  return { ...progresso, aulas };
}

/** Apaga só os tópicos da trilha; as aulas lidas continuam. */
export function limparTrilha(
  progresso: Progresso,
  trilhaId: string,
): Progresso {
  return {
    ...progresso,
    topicos: Object.fromEntries(
      Object.entries(progresso.topicos).filter(
        ([chave]) => !chave.startsWith(`${trilhaId}/`),
      ),
    ),
  };
}

export function contarFeitos(
  trilha: TrilhaResumida,
  progresso: Progresso,
): number {
  return trilha.fases
    .flatMap((fase) => fase.topicos)
    .filter((topico) => topicoFeito(progresso, trilha.id, topico.id)).length;
}

/** De 0 a 100, arredondada para baixo: 100 só com tudo feito. */
export function porcentagem(
  trilha: TrilhaResumida,
  progresso: Progresso,
): number {
  const total = trilha.fases.flatMap((fase) => fase.topicos).length;
  if (total === 0) return 0;
  return Math.floor((contarFeitos(trilha, progresso) * 100) / total);
}
