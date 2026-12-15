import type { MDXContent } from "mdx/types";
import type { Aula } from "./aulas";

/**
 * O texto da aula, já compilado no build. Só aceita uma `Aula` vinda de
 * getAula(), então o caminho nunca é montado direto da URL.
 */
export async function getTextoDaAula({
  trilha,
  topico,
  slug,
}: Aula): Promise<MDXContent> {
  const modulo = await import(
    // Sem nenhum .mdx no repositório, o build não pode quebrar aqui.
    /* turbopackOptional: true */
    `../../conteudo/aulas/${trilha}/${topico}/${slug}.mdx`
  );
  return modulo.default;
}
