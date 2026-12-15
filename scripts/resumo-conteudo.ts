// Importar as trilhas e ler as aulas também as valida: conteúdo inválido
// encerra com erro.
import { getAulas } from "../src/conteudo/aulas";
import { contarTopicos, getTrilhas } from "../src/conteudo/trilhas";

for (const trilha of getTrilhas()) {
  const aulas = getAulas().filter((aula) => aula.trilha === trilha.id);
  console.log(
    `${trilha.titulo}: ${trilha.fases.length} fases, ${contarTopicos(trilha)} tópicos, aulas publicadas: ${aulas.length}`,
  );
}
