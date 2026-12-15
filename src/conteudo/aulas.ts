import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { parse } from "yaml";
import { z } from "zod";
import type { AulaMeta } from "./tipos";
import { getTopico, getTrilha, getTrilhas } from "./trilhas";

/** `slug` é o nome do arquivo sem extensão, ex.: "01-flexbox-na-pratica". */
export type Aula = AulaMeta & { slug: string };

const PASTA = path.join(process.cwd(), "conteudo", "aulas");
const CAMINHO = /^([^/]+)\/([^/]+)\/(\d{2}-[a-z0-9-]+)\.mdx$/;
const CABECALHO = /^﻿?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;

z.config(z.locales.ptBR());

const esquemaAula = z.strictObject({
  titulo: z.string().trim().min(1),
  trilha: z.string(),
  topico: z.string(),
  ordem: z.number().int().positive(),
  resumo: z.string().trim().min(1),
  duracaoMin: z.number().int().positive().optional(),
  publicada: z.boolean(),
  atualizadaEm: z.iso.date(),
}) satisfies z.ZodType<AulaMeta>;

/** Lê uma aula. Lança um erro com o motivo se o arquivo for inválido. */
function lerAula(arquivo: string): Aula {
  const partes = CAMINHO.exec(arquivo);
  if (!partes) {
    throw new Error("o caminho deve ser <trilha>/<topico>/<NN-slug>.mdx");
  }
  const [, pastaTrilha, pastaTopico, slug] = partes;

  const cabecalho = CABECALHO.exec(
    readFileSync(path.join(PASTA, arquivo), "utf8"),
  );
  if (!cabecalho) throw new Error("falta o cabeçalho entre linhas ---");

  const resultado = esquemaAula.safeParse(parse(cabecalho[1]));
  if (!resultado.success) throw new Error(z.prettifyError(resultado.error));
  const meta = resultado.data;

  if (!getTrilha(meta.trilha)) {
    throw new Error(`a trilha "${meta.trilha}" não existe em TRILHAS`);
  }
  if (!getTopico(meta.trilha, meta.topico)) {
    throw new Error(
      `o tópico "${meta.topico}" não existe na trilha "${meta.trilha}"`,
    );
  }
  if (meta.trilha !== pastaTrilha || meta.topico !== pastaTopico) {
    throw new Error(
      `o cabeçalho diz "${meta.trilha}/${meta.topico}", mas o arquivo está em "${pastaTrilha}/${pastaTopico}"`,
    );
  }
  return { ...meta, slug };
}

/**
 * Lança um erro com todos os problemas encontrados, o que interrompe o build.
 * Rascunhos também são validados, para o erro aparecer antes de publicar.
 */
function lerAulas(): Aula[] {
  if (!existsSync(PASTA)) return [];

  const aulas: Aula[] = [];
  const erros: string[] = [];
  const ordens = new Map<string, string>();

  const arquivos = readdirSync(PASTA, { recursive: true, encoding: "utf8" })
    .map((arquivo) => arquivo.replaceAll("\\", "/"))
    .filter((arquivo) => arquivo.endsWith(".mdx"))
    .sort();

  for (const arquivo of arquivos) {
    try {
      const aula = lerAula(arquivo);
      const posicao = `${aula.trilha}/${aula.topico}/${aula.ordem}`;
      const repetida = ordens.get(posicao);
      if (repetida) {
        throw new Error(`a ordem ${aula.ordem} já é usada por ${repetida}`);
      }
      ordens.set(posicao, arquivo);
      aulas.push(aula);
    } catch (erro) {
      const motivo = erro instanceof Error ? erro.message : String(erro);
      erros.push(`${arquivo}: ${motivo.replaceAll("\n", "\n    ")}`);
    }
  }

  if (erros.length > 0) {
    throw new Error(
      `Aulas inválidas em conteudo/aulas:\n- ${erros.join("\n- ")}`,
    );
  }
  return aulas;
}

/** Aulas publicadas, na ordem do roadmap: trilha, fase, tópico e `ordem`. */
export const getAulas = cache((): Aula[] => {
  const publicadas = lerAulas().filter((aula) => aula.publicada);

  return getTrilhas().flatMap((trilha) =>
    trilha.fases
      .flatMap((fase) => fase.topicos)
      .flatMap((topico) =>
        publicadas
          .filter(
            (aula) => aula.trilha === trilha.id && aula.topico === topico.id,
          )
          .sort((a, b) => a.ordem - b.ordem),
      ),
  );
});

export function getAulasDoTopico(trilhaId: string, topicoId: string): Aula[] {
  return getAulas().filter(
    (aula) => aula.trilha === trilhaId && aula.topico === topicoId,
  );
}

export function getAula(
  trilhaId: string,
  topicoId: string,
  slug: string,
): Aula | undefined {
  return getAulasDoTopico(trilhaId, topicoId).find(
    (aula) => aula.slug === slug,
  );
}

/** As `limite` aulas atualizadas por último, da mais nova para a mais antiga. */
export function getAulasRecentes(limite: number): Aula[] {
  return getAulas()
    .toSorted((a, b) => b.atualizadaEm.localeCompare(a.atualizadaEm))
    .slice(0, limite);
}

/** Vizinhas na mesma trilha, atravessando tópicos e fases. */
export function anteriorEProxima(aula: Aula): {
  anterior?: Aula;
  proxima?: Aula;
} {
  const aulas = getAulas().filter(({ trilha }) => trilha === aula.trilha);
  const posicao = aulas.findIndex(
    ({ topico, slug }) => topico === aula.topico && slug === aula.slug,
  );
  if (posicao === -1) return {};
  return { anterior: aulas[posicao - 1], proxima: aulas[posicao + 1] };
}

export function urlDaAula({ trilha, topico, slug }: Aula): string {
  return `/aulas/${trilha}/${topico}/${slug}`;
}
