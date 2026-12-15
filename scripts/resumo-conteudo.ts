// Importar as trilhas também as valida: conteúdo inválido encerra com erro.
import { contarTopicos, getTrilhas } from "../src/conteudo/trilhas";

for (const trilha of getTrilhas()) {
  console.log(
    `${trilha.titulo}: ${trilha.fases.length} fases, ${contarTopicos(trilha)} tópicos`,
  );
}
