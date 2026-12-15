---
name: criar-aula
description: Cria uma aula em MDX para um tópico do roadmap da Rota. Use quando eu pedir para criar, escrever ou atualizar uma aula.
---

# Criar aula

Quem lê está estudando para uma vaga remota e vai confiar no que a aula diz. Por isso, estar certo vale mais do que ser completo: se não deu para confirmar, fica de fora.

## 1. Descubra o tópico

O pedido traz trilha, tópico e, às vezes, o assunto e anotações do autor.

- Se faltar trilha ou tópico, liste os de `src/conteudo/trilhas/` por fase (título e id) e pergunte. Com uma trilha só, ela é a padrão.
- Se o tópico pedido não existir, mostre os mais próximos e pergunte. Não crie tópico novo por conta própria.
- Anotações do autor servem de base, mas também precisam ser conferidas no passo 3.

## 2. Leia o que já existe

- O tópico na trilha: `resumo`, `ferramentas` e `recursos`.
- Todos os arquivos em `conteudo/aulas/<trilha>/<topico>/`, inclusive rascunhos. A próxima `ordem` é a maior existente + 1 (ou 1).
- Se não houver aula no tópico, leia uma de outro tópico para pegar o tom.

Escolha **um** assunto que caiba na leitura e não repita as outras aulas. Se o assunto pedido já estiver coberto, diga em qual aula e pergunte se é para atualizá-la.

## 3. Pesquise antes de escrever

Consulte a documentação oficial atual: Context7 ou o site oficial (MDN, react.dev, nextjs.org etc.). Faça isso mesmo com assunto conhecido, porque APIs mudam e o que você lembra pode estar velho.

- Confirme cada API, atributo, opção e comportamento que a aula vai citar.
- Nunca invente API, número, estatística de mercado ou link.
- Abra cada link que for usar e confira que a página existe e trata do assunto. Código 200 sozinho não basta: há sites que respondem 200 para página inexistente.

## 4. Crie o arquivo

`conteudo/aulas/<trilha>/<topico>/<NN>-<slug>.mdx`, com `NN` igual à `ordem` em dois dígitos e `slug` só com `a-z`, `0-9` e hífen.

```yaml
---
titulo: Flexbox na prática
trilha: fullstack-remoto
topico: css-moderno
ordem: 1
resumo: Uma frase com o que a pessoa vai saber fazer no fim.
duracaoMin: 10
publicada: false
atualizadaEm: 2026-12-15
---
```

- `publicada: false` sempre: quem publica é o autor, depois de ler.
- `atualizadaEm` é a data de hoje.
- `trilha` e `topico` iguais às pastas. Campo a mais quebra o build.
- Valor com `: ` ou ` #` precisa de aspas.

### Estrutura

Use estes títulos `##`, nesta ordem. Em "Conceito", "Exemplo" e "Exercício", pode trocar por um título que diga o assunto.

1. **Por que isso importa**: 1 ou 2 parágrafos curtos, ligados ao trabalho e a vagas, sem promessa nem estatística sem fonte.
2. **Conceito**: a ideia em partes pequenas, com `<Nota>` onde as pessoas costumam errar.
3. **Exemplo**: código completo, que roda ao ser colado, e a explicação das partes que importam.
4. **Exercício guiado**: `<Passos>` com ações concretas e como saber que deu certo.
5. **Desafio**: `<Exercicio>` que aplica a ideia em outra situação, com uma dica que ajuda sem entregar a resposta.
6. **Para ir além**: de 1 a 4 links oficiais, abertos no passo 3.

### Componentes

Já estão disponíveis, sem `import`. A linha em branco depois de abrir e antes de fechar faz o Markdown de dentro funcionar.

```mdx
<Nota tipo="atencao">

Use `tipo="dica"` para atalhos e `tipo="atencao"` para pegadinhas.

</Nota>

<Passos>

1. Primeiro passo.
2. Segundo passo.

</Passos>

<Exercicio titulo="Nome do desafio" dica="Texto simples, sem Markdown e sem aspas duplas.">

Enunciado do desafio.

</Exercicio>
```

### Cuidados com o MDX

- Em texto corrido, `<tag>` e `{chaves}` são lidos como código: ponha entre crases.
- Não use `#` (o título vem do cabeçalho) nem tabelas (não há suporte a GFM).
- Todo bloco de código leva a linguagem: `html`, `css`, `tsx`, `bash`.

### Texto

- Português do Brasil, "você", frases curtas, uma ideia por parágrafo.
- Termo técnico em inglês quando é o nome usado no mercado (deploy, landmark, hook). Explique na primeira vez.
- De 8 a 15 minutos de leitura. Conte cerca de 180 palavras por minuto no texto e some 1 minuto por bloco de código a estudar; use o resultado em `duracaoMin`. Não inclua o tempo do exercício. Se passar de 15, divida o assunto e sugira a próxima aula.

## 5. Confira

1. Rode o código do exemplo, ou valide com a ferramenta adequada. Se não for possível, diga isso ao autor.
2. Rode `npm run build` e corrija os erros. O build também compila rascunhos, mas não gera página para eles.
3. Releia como quem nunca viu o assunto: algum termo apareceu sem explicação? Alguma afirmação ficou sem fonte?

## Atualizar uma aula

Mude só o necessário, confira de novo o que for alterado e troque `atualizadaEm`. Mantenha `ordem`, `publicada` e o nome do arquivo: ele é a URL e a chave do progresso, então renomear apaga a marca de lida de quem já leu.

## Resposta final

Diga o caminho do arquivo, o resultado do build e qualquer ponto que não deu para confirmar. Se a aula for rascunho, termine com:

> Revise e troque publicada para true quando estiver bom.
