# Rota — site de roadmaps e aulas: plano em prompts

Dez 15, 2026 · Luis

## Resumo

Rota é um site **pessoal e aberto**: é o roadmap de estudos do Luis rumo a uma vaga remota internacional, e qualquer pessoa pode entrar, seguir as mesmas trilhas e marcar o próprio progresso. As **aulas** entram aos poucos, geradas com o Claude conforme os estudos avançam.

A interação segue a referência (ganeko.dev/roadmaps), **sem copiar marca nem visual**: trilhas → fases numeradas → tópicos com explicação curta, ferramentas e fontes → projeto prático no fim de cada fase. O que a Rota acrescenta: progresso salvo no navegador e uma página de aulas por tópico.

| Página | O que mostra |
| --- | --- |
| `/` Início | O que é a Rota, as trilhas disponíveis e o progresso de cada uma |
| `/roadmaps/[trilha]` Trilha | Fases numeradas em coluna vertical, tópicos expansíveis, projeto prático por fase, progresso |
| `/aulas` Aulas | Todas as aulas publicadas, agrupadas por fase e tópico |
| `/aulas/[trilha]/[topico]/[aula]` Aula | O texto da aula, com anterior/próxima e "Marcar como lida" |

### Decisões tomadas

- **Público, sem login.** Qualquer um acessa. O progresso fica no `localStorage` de cada navegador. Não há banco de dados.
- **Tudo em PT-BR** na interface e nas aulas. Nomes no código também em português; README e commits em inglês (é o que um recrutador de fora lê no GitHub).
- **Um repositório só**, Next.js, sem monorepo.
- **Conteúdo no próprio repositório:** as trilhas ficam em arquivos TypeScript tipados e as aulas em arquivos `.mdx`. Adicionar uma aula = criar um arquivo e fazer commit.
- **Fontes de estudo são opcionais.** Um tópico pode não ter nenhuma. Curso que ainda vai ser comprado entra com `status: 'planejado'` e sem link, e aparece como "em breve".
- **Uma trilha para começar:** "Full-stack remoto internacional" (seção "Conteúdo inicial"). A estrutura já aceita mais trilhas, como a referência tem duas.
- **Visual próprio**, escuro, com animações discretas. Nada de 3D no MVP.
- **Deploy na Vercel**, plano grátis, endereço `*.vercel.app` até existir um domínio.

### Fora do escopo (por enquanto)

Login, sincronização entre aparelhos, comentários, busca, i18n, vista em grafo, 3D. Ficam na seção "Depois do MVP".

## Regras do produto

### Progresso

| Regra | Detalhe |
| --- | --- |
| O que se marca | Tópico (feito / não feito) e aula (lida / não lida) |
| Onde fica | `localStorage`, chave `rota:progresso:v1` |
| Formato | `{ versao: 1, topicos: { "<trilha>/<topico>": "<data ISO>" }, aulas: { "<trilha>/<topico>/<aula>": "<data ISO>" } }` |
| Contagem | Barra por fase ("3 de 5") e por trilha (%). Só tópicos contam para a barra; aulas lidas aparecem como selo |
| Limpar | Botão "Recomeçar trilha" com confirmação em linha (sem `window.confirm`), apaga só os tópicos daquela trilha |
| Primeira renderização | O servidor renderiza tudo como "não feito"; o progresso entra depois de montar no navegador, sem pulo de layout |

### Fontes de estudo

| Situação | Como aparece |
| --- | --- |
| Tópico sem fontes | Nada (a seção some) |
| Fonte com `status: 'disponivel'` | Card com tipo, título, selo "Grátis" se for o caso, abre em nova aba |
| Fonte com `status: 'planejado'` | Card apagado com o selo "Em breve", sem link |

### Aulas

- Cada aula pertence a **um tópico**. Um tópico pode ter 0 ou mais aulas.
- No roadmap, o tópico mostra "2 aulas" com link. Sem aulas, mostra "Aulas em breve".
- A aula só aparece no site se `publicada: true` no cabeçalho (rascunhos ficam no repositório sem aparecer).

## Arquitetura

### Stack

| Camada | Escolha | Por quê |
| --- | --- | --- |
| Framework | Next.js 16, App Router, TypeScript | Páginas estáticas, SEO, deploy grátis, e é o que as vagas React pedem |
| Estilo | Tailwind CSS v4 | Rápido e sem dependência de biblioteca de componentes |
| Aulas | Arquivos `.mdx` com cabeçalho (frontmatter), validados com Zod | Claude Code escreve o arquivo direto; tudo versionado |
| Animação | Motion (motion.dev) | Expandir tópico, entrada das fases, barra de progresso |
| Código nas aulas | Shiki | Destaque de sintaxe no build |
| Deploy | Vercel | Grátis, com preview a cada push |

> Antes de cada prompt que usa uma biblioteca, o Claude Code deve consultar o **Context7** para pegar a API atual (Next 16, Tailwind 4, Motion, MDX). A forma exata de renderizar MDX fica a cargo do Prompt 7 confirmar.

### Pastas

| Caminho | O que tem |
| --- | --- |
| `docs/plano-roadmaps.md` | Este arquivo (os prompts citam as seções pelo título) |
| `src/conteudo/tipos.ts` | Tipos `Trilha`, `Fase`, `Topico`, `Recurso`, `AulaMeta` |
| `src/conteudo/trilhas/fullstack-remoto.ts` | A trilha inicial |
| `src/conteudo/trilhas/index.ts` | Lista de trilhas + funções `getTrilhas()`, `getTrilha(id)`, `getTopico(trilha, topico)` |
| `src/conteudo/aulas.ts` | Lê os `.mdx`, valida o cabeçalho com Zod, `getAulas()`, `getAulasDoTopico()`, `getAula()` |
| `conteudo/aulas/<trilha>/<topico>/<NN-slug>.mdx` | As aulas |
| `src/progresso/` | `useProgresso()` e helpers do `localStorage` |
| `src/componentes/roadmap/` | `CabecalhoTrilha`, `Fase`, `TopicoCard`, `RecursoCard`, `ProjetoPratico`, `BarraProgresso` |
| `src/componentes/aula/` | Componentes usados dentro do MDX: `Nota`, `Passos`, `Exercicio` |
| `src/app/` | Rotas da tabela do Resumo |
| `.claude/skills/criar-aula/SKILL.md` | Skill do projeto para gerar aulas |

### Tipos principais

```ts
type Recurso = {
  titulo: string
  tipo: 'doc' | 'video' | 'curso' | 'artigo' | 'repo' | 'livro'
  url?: string               // obrigatório quando status = 'disponivel'
  gratuito: boolean
  status: 'disponivel' | 'planejado'
}

type Topico = {
  id: string                 // único dentro da trilha, ex.: 'react-estado'
  titulo: string
  resumo: string             // 2 a 4 frases, como na referência
  ferramentas?: string[]     // ex.: ['useState', 'useReducer', 'React DevTools']
  recursos?: Recurso[]
}

type Fase = {
  id: string
  numero: number             // 1, 2, 3… (exibido como 01, 02…)
  titulo: string
  descricao: string          // 1 frase
  topicos: Topico[]
  projeto: { titulo: string; descricao: string }
}

type Trilha = {
  id: string                 // vira a URL: /roadmaps/fullstack-remoto
  titulo: string
  descricao: string
  fases: Fase[]
}

type AulaMeta = {            // cabeçalho do .mdx
  titulo: string
  trilha: string
  topico: string
  ordem: number
  resumo: string
  duracaoMin?: number
  publicada: boolean
  atualizadaEm: string       // AAAA-MM-DD
}
```

## Telas

### Início `/`

```text
Rota                                   [Roadmaps] [Aulas]   (GitHub ↗)
──────────────────────────────────────────────────────────────────────
Meu caminho até uma vaga remota internacional.
Siga o mesmo roadmap, marque o que já estudou e
leia as aulas conforme elas saem.

┌ Full-stack remoto internacional ─────────────────┐
│ 6 fases · 30 tópicos · 4 aulas                   │
│ ███████░░░░░░░░ 32%          [Abrir roadmap →]   │
└──────────────────────────────────────────────────┘

Aulas recentes
· Componentes e props — React e TypeScript · 12 min
· ...                                   [Ver todas as aulas →]
```

### Trilha `/roadmaps/[trilha]`

```text
Rota                                   [Roadmaps] [Aulas]
[ Full-stack remoto ]  (abas de trilha; só aparece se houver 2+)

Full-stack remoto internacional
O que estudar, em que ordem.               ███████░░░ 32% (fixo no topo ao rolar)

01  Fundamentos da web                                   3 de 5
    HTML, CSS e JavaScript bem feitos antes de framework.
    │
    ├─ ☑ HTML semântico                                       ▾
    ├─ ☐ CSS moderno: flexbox e grid                          ▸
    │    (aberto)
    │    Resumo em 2 a 4 frases…
    │    Ferramentas: Flexbox · Grid · DevTools
    │    Fontes: [doc · MDN — Grid ↗ · Grátis] [curso · Em breve]
    │    Aulas: 2 aulas →        [ Marcar como feito ]
    ├─ ☐ JavaScript moderno                                   ▸
    │
    └─ PROJETO PRÁTICO  Landing page acessível
       Descrição em 1–2 frases.

02  React e TypeScript                                   0 de 5
    …
                                   [Recomeçar trilha] (texto, pede confirmação)
```

- Uma linha vertical liga os tópicos da fase. Ela "enche" (cor de destaque) conforme os tópicos são marcados.
- Tocar no título abre/fecha o tópico (accordion, com `aria-expanded`). Só o checkbox marca como feito.
- Cada tópico tem âncora `#<topico>` para compartilhar o link.
- No celular (375 px), tudo em uma coluna, áreas de toque de 44 px.

### Aulas `/aulas`

```text
Aulas
4 aulas publicadas. Novas aulas saem conforme eu estudo.

01 Fundamentos da web
   CSS moderno: flexbox e grid
     ✓ 01 · Flexbox na prática · 10 min
       02 · Grid para layouts · 15 min
02 React e TypeScript
   Componentes e props
       01 · Componentes e props · 12 min
```

Fases e tópicos sem aula não aparecem. Sem nenhuma aula: "As primeiras aulas estão a caminho." com link para o roadmap.

### Aula `/aulas/[trilha]/[topico]/[aula]`

```text
Roadmaps › Full-stack remoto › CSS moderno            (trilha de navegação)
Flexbox na prática
10 min · atualizada em 15/12/2026

[texto da aula em MDX, largura de leitura ~70 caracteres]

[ Marcar como lida ]
← Aula anterior                         Próxima aula →
Voltar ao tópico no roadmap
```

## Conteúdo inicial

Trilha `fullstack-remoto`, "Full-stack remoto internacional". Os títulos abaixo são a base; o Prompt 2 escreve os resumos e o Luis ajusta o que quiser.

| Fase | Tópicos | Projeto prático |
| --- | --- | --- |
| 01 Fundamentos da web | HTML semântico · CSS moderno: flexbox e grid · JavaScript moderno · Git e GitHub · Acessibilidade básica | Landing page acessível e responsiva |
| 02 React e TypeScript | TypeScript essencial · Componentes e props · Estado e efeitos · Next.js App Router · Busca de dados e cache | App de tarefas em Next.js com deploy |
| 03 Frontend criativo | Animações com CSS · Motion · GSAP e ScrollTrigger · Three.js: o básico · React Three Fiber · Performance de animação | Seção hero 3D interativa no portfólio |
| 04 Backend e dados | Node.js e APIs REST · SQL e Postgres · Autenticação · Validação com Zod · Supabase | API com login para o app da fase 02 |
| 05 Qualidade e entrega | Testes com Vitest · Testes E2E com Playwright · CI com GitHub Actions · Core Web Vitals | CI com testes no app da fase 02 |
| 06 Carreira remota | Inglês técnico · Portfólio e GitHub · Currículo e LinkedIn em inglês · Entrevistas técnicas · Contratação internacional (contractor, pagamentos) | Candidatar-se a 5 vagas remotas |

## Skills e plugins do Claude Code

Instale com `/plugin` no Claude Code. Não precisa de todos de uma vez.

| Quando | Skill / plugin | Para quê |
| --- | --- | --- |
| Sempre | **Context7** | API atual das bibliotecas |
| Sempre | **superpowers** (`verification-before-completion`, `systematic-debugging`) | Não dizer "pronto" sem rodar build; debugar com método |
| Prompts 3–6 | **frontend-design** | Visual com identidade própria, sem cara de template |
| Prompts 3–6 | **vectorlab-ux-skills** (`motion`, `reduced-motion`, `keyboard`, `viewports`, `empty-states`, `ux-audit`) | Regras de UX concretas e auditoria no fim |
| Prompt 8 | **skill-creator** | Criar e testar a skill `criar-aula` |
| Prompt 10 | **vercel** | Deploy e previews |
| Prompt 11 | **Playwright**, **code-review** | Testar o fluxo no navegador e revisar o código |

## Passo a passo

Cada prompt é colado sozinho no Claude Code, na pasta do projeto. Depois de cada um que funcionar, confira o "Para ver" e faça um commit. Abrir uma branch por fase e um PR no fim dela deixa o histórico limpo (e gera preview na Vercel a partir da Fase 2).

| Fase | Prompts | Resultado |
| --- | --- | --- |
| 0 Preparação | — | Pasta, repositório e este plano em `docs/` |
| 1 Base | 0, 1, 2 | Projeto rodando, tipos e trilha inicial |
| 2 Roadmap | 3, 4, 5, 6 | Início e trilha navegáveis, com progresso e animações |
| 3 Aulas | 7, 8, 9 | Página de aulas, skill `criar-aula` e a primeira aula |
| 4 Publicar | 10, 11 | Site no ar e revisado |
| Rotina | A, B | Adicionar aula e adicionar fonte, sempre que quiser |

### Fase 0 — preparação

1. Crie a pasta `rota` e um repositório **público** `rota` no GitHub.
2. Salve este arquivo como `docs/plano-roadmaps.md`.
3. No Claude Code, instale os plugins: Context7, superpowers, frontend-design.

```bash
mkdir rota && cd rota && git init
mkdir docs  # copie este arquivo para docs/plano-roadmaps.md
git add . && git commit -m "docs: add project plan"
git branch -M main
git remote add origin git@github.com:<seu-usuario>/rota.git && git push -u origin main
```

### Fase 1 — base (`git checkout -b fase-1-base`)

1. **Prompt 0.** Para ver: existe um `CLAUDE.md` e nenhum código foi criado.
2. **Prompt 1.** Para ver: `npm run dev` abre uma página "Rota" escura em `localhost:3000`; `npm run build` e `npm run lint` passam.
3. **Prompt 2.** Para ver: `npm run build` passa, e `npx tsx scripts/resumo-conteudo.ts` mostra "6 fases, 30 tópicos".
4. Commit, push e merge no `main`.

### Fase 2 — roadmap (`git checkout -b fase-2-roadmap`)

1. **Prompt 3.** Para ver: o cabeçalho com Roadmaps/Aulas aparece em todas as páginas, e o Início mostra o card da trilha.
2. **Prompt 4.** Para ver: `/roadmaps/fullstack-remoto` mostra as 6 fases numeradas; abrir "CSS moderno" mostra resumo e ferramentas; `#css-moderno` na URL abre direto nele.
3. **Prompt 5.** Para ver: marque 2 tópicos, recarregue a página e eles continuam marcados; a barra da fase mostra "2 de 5" e o Início mostra a porcentagem.
4. **Prompt 6.** Para ver: as fases entram suavemente ao rolar; com "reduzir movimento" ligado no sistema, nada anima; tudo funciona só com teclado.
5. Commit, PR, confira o preview, merge.

### Fase 3 — aulas (`git checkout -b fase-3-aulas`)

1. **Prompt 7.** Para ver: `/aulas` lista a aula de exemplo; abrir a aula mostra código colorido e "Marcar como lida"; o tópico no roadmap mostra "1 aula".
2. **Prompt 8.** Para ver: existe `.claude/skills/criar-aula/SKILL.md`, e `/criar-aula` aparece no Claude Code.
3. **Prompt 9.** Para ver: a nova aula aparece em `/aulas` e o build passa. **Leia a aula inteira antes do merge.**
4. Commit, PR, merge.

### Fase 4 — publicar (`git checkout -b fase-4-publicar`)

1. **Prompt 10.** Para ver: o site abre no endereço `*.vercel.app`, e compartilhar o link no WhatsApp mostra título e imagem.
2. **Prompt 11.** Para ver: o Claude Code devolve o checklist de testes item por item, com tudo passando.
3. Merge. A partir daqui, cada push no `main` publica sozinho.

## Prompts para o Claude Code, em ordem

### Prompt 0 — Regras do projeto

```text
Vamos criar a Rota, um site de roadmaps de estudo com aulas. O plano completo está em docs/plano-roadmaps.md: leia tudo antes de começar.

Nesta etapa, só crie o CLAUDE.md (curto, até 60 linhas), com:
- O que é o projeto (2 linhas) e a stack da seção "Arquitetura".
- Comandos: npm run dev, npm run build, npm run lint.
- A tabela de pastas da seção "Pastas".
- Regras:
  - "Consulte o Context7 antes de usar APIs de Next.js, Tailwind, Motion ou MDX."
  - "Server Components por padrão; 'use client' só onde há interação (progresso, accordion)."
  - "Componentes nunca leem arquivos direto: usam src/conteudo/."
  - "Interface e aulas em português do Brasil. Nomes de código em português, como no plano; commits e README em inglês."
  - "Toda animação respeita prefers-reduced-motion."
  - "Nunca invente links de fontes. Sem link verificado, use status 'planejado' sem url."
  - "Mudou o formato do progresso? Suba a versão da chave e migre os dados antigos."
  - "Antes de dizer que terminou, rode npm run build e npm run lint."
Não crie código nesta etapa.
```

### Prompt 1 — Projeto Next.js

```text
Leia docs/plano-roadmaps.md, seções "Decisões tomadas" e "Arquitetura". Consulte o Context7 para Next.js 16 e Tailwind CSS v4.

1. Crie o projeto Next.js nesta pasta (sem apagar docs/ nem CLAUDE.md): TypeScript, App Router, Tailwind v4, ESLint, pasta src/, alias @/*, npm. Use o comando não interativo.
2. Configure o tema escuro como padrão em CSS variables (fundo, superfície, borda, texto, texto suave, destaque, sucesso) e uma fonte sans e uma mono via next/font. Escolha uma paleta própria e sóbria, com um único tom de destaque; não copie a referência.
3. src/app/layout.tsx: lang="pt-BR", metadata com título "Rota" e descrição do Resumo.
4. src/app/page.tsx: por enquanto só "Rota" e a frase do Início.
5. Adicione ao .gitignore o que faltar e um README.md curto em inglês (o que é, stack, como rodar).
Rode npm run build e npm run lint e corrija os erros.
```

### Prompt 2 — Tipos e trilha inicial

```text
Leia docs/plano-roadmaps.md, seções "Tipos principais", "Regras do produto" e "Conteúdo inicial".

1. src/conteudo/tipos.ts com os tipos exatamente como no plano.
2. src/conteudo/trilhas/fullstack-remoto.ts com a trilha da tabela "Conteúdo inicial": ids em kebab-case sem acento, numero de 1 a 6, uma descricao de 1 frase por fase, e para cada tópico um resumo de 2 a 4 frases em português simples (o que é e por que importa para uma vaga remota) e de 2 a 5 ferramentas.
   Fontes: inclua no máximo 2 por tópico e só documentação oficial gratuita cujo endereço você confirmou abrir (MDN, react.dev, nextjs.org, typescriptlang.org, threejs.org, motion.dev, gsap.com, supabase.com, playwright.dev, vitest.dev, docs.github.com, web.dev). Se não conseguir confirmar, deixe o tópico sem fontes. Não invente URLs.
3. src/conteudo/trilhas/index.ts com TRILHAS, getTrilhas(), getTrilha(id), getTopico(trilhaId, topicoId) e contarTopicos(trilha).
4. Uma checagem que roda no build e quebra se: houver id de tópico repetido na trilha, numero de fase repetido, ou fonte 'disponivel' sem url.
5. scripts/resumo-conteudo.ts que imprime "N fases, M tópicos" por trilha (rodar com npx tsx).
Rode build e lint.
```

### Prompt 3 — Layout e Início

```text
Leia docs/plano-roadmaps.md, seções "Telas" (Início) e "Regras do produto". Use a skill frontend-design para a direção visual: escuro, tipografia forte, muito espaço, um tom de destaque. Nada de gradiente arco-íris, glassmorphism ou ícones decorativos em excesso.

1. Cabeçalho fixo em src/componentes/Cabecalho.tsx: "Rota" (link para /), links Roadmaps e Aulas com estado ativo, link para o GitHub do projeto (ícone com aria-label). Rodapé simples com "Feito por Luis" e o link do repositório.
2. Início (src/app/page.tsx): título e frase do layout; um card por trilha com nº de fases, tópicos e aulas (aulas = 0 por enquanto) e o botão "Abrir roadmap"; deixe o espaço da barra de progresso pronto (ela ganha dados no Prompt 5).
3. A seção "Aulas recentes" só aparece se houver aulas (fica escondida por enquanto).
4. Layout de 375 px a 1280 px sem rolagem horizontal; largura máxima de conteúdo ~880 px.
Rode build e lint.
```

### Prompt 4 — Página da trilha

```text
Leia docs/plano-roadmaps.md, seção "Telas" (Trilha) e "Fontes de estudo".

1. src/app/roadmaps/[trilha]/page.tsx com generateStaticParams e generateMetadata (título e descrição da trilha); notFound() para trilha inexistente.
2. Componentes em src/componentes/roadmap/:
   - CabecalhoTrilha: título, descrição; abas de trilha só se houver 2 ou mais.
   - Fase: número com dois dígitos ("01"), título, descrição, contador "x de y" (0 por enquanto), lista de tópicos ligados por uma linha vertical, e ProjetoPratico no fim com o rótulo "PROJETO PRÁTICO".
   - TopicoCard: título que abre/fecha (button com aria-expanded e aria-controls), checkbox separado (desabilitado por enquanto), e quando aberto: resumo, ferramentas em chips, fontes, e a linha de aulas ("Aulas em breve" por enquanto).
   - RecursoCard: os dois estados da tabela "Fontes de estudo"; links externos com target="_blank" rel="noopener noreferrer".
3. Âncora id={topico.id} em cada tópico; ao abrir a página com #id, esse tópico abre e rola até ele.
4. Botão "Recomeçar trilha" no fim, só visual por enquanto.
Rode build e lint.
```

### Prompt 5 — Progresso

```text
Leia docs/plano-roadmaps.md, seção "Progresso".

1. src/progresso/armazenamento.ts: ler, gravar e validar o objeto da chave rota:progresso:v1 (JSON inválido ou versão diferente = começa vazio, sem quebrar). Funções puras: marcarTopico, desmarcarTopico, marcarAula, limparTrilha, contarFeitos(trilha, progresso), porcentagem(trilha, progresso).
2. src/progresso/useProgresso.ts: hook client que lê depois de montar (evita erro de hidratação), grava a cada mudança e escuta o evento "storage" para sincronizar entre abas.
3. Ligue no site:
   - checkbox do TopicoCard marca/desmarca;
   - contador "x de y" de cada fase e linha vertical preenchida até o último tópico feito;
   - barra de % no cabeçalho da trilha, que fica fixa no topo ao rolar;
   - barra de % no card da trilha no Início;
   - "Recomeçar trilha" com confirmação em linha ("Apagar o progresso desta trilha?" Apagar / Cancelar), sem window.confirm.
4. Antes de montar, mostre tudo como não feito com o mesmo tamanho (sem pulo de layout).
Rode build e lint.
```

### Prompt 6 — Animações e acabamento

```text
Leia docs/plano-roadmaps.md, seção "Telas". Use as skills vectorlab-ux-skills:motion, reduced-motion, keyboard, viewports e empty-states. Consulte o Context7 para Motion.

1. Com Motion: fases entram com fade + leve subida ao entrar na tela (uma vez só); abrir/fechar tópico anima a altura; o checkbox e a linha vertical animam ao marcar; a barra de % anima a largura. Durações curtas (150–300 ms).
2. prefers-reduced-motion: sem movimento, só troca de estado.
3. Teclado: foco visível em tudo, ordem lógica, Enter/Espaço abrem tópico e marcam checkbox.
4. Contraste AA em texto e bordas de controles; áreas de toque de 44 px no celular.
5. Página 404 simples em português com link para o Início.
Ao terminar, rode vectorlab-ux-skills:ux-audit nas páginas Início e Trilha e corrija o que ele apontar. Rode build e lint.
```

### Prompt 7 — Aulas

```text
Leia docs/plano-roadmaps.md, seções "Aulas", "Telas" (Aulas e Aula) e "Tipos principais" (AulaMeta). Consulte o Context7 para escolher a forma atual recomendada de renderizar arquivos .mdx com frontmatter no Next.js 16 App Router (geração estática), e me diga em 2 linhas qual escolheu e por quê.

1. src/conteudo/aulas.ts: lê conteudo/aulas/<trilha>/<topico>/*.mdx, valida o cabeçalho com Zod contra AulaMeta, confere que trilha e topico existem em TRILHAS (senão o build quebra com mensagem clara), ignora publicada: false. Funções: getAulas(), getAulasDoTopico(trilha, topico), getAula(trilha, topico, slug), getAulasRecentes(n), anteriorEProxima(aula).
2. Componentes MDX em src/componentes/aula/: Nota (tipos dica/atenção), Passos, Exercicio; código com Shiki no build.
3. Páginas /aulas e /aulas/[trilha]/[topico]/[aula] como no layout, com generateStaticParams, metadata e trilha de navegação. "Marcar como lida" usa marcarAula do progresso.
4. Ligue as aulas no resto do site: linha "N aulas →" no TopicoCard (link para a primeira aula), selo de lida, contagem de aulas no card do Início e a seção "Aulas recentes".
5. Crie uma aula de exemplo curta em conteudo/aulas/fullstack-remoto/css-moderno/01-flexbox-na-pratica.mdx usando os três componentes e um bloco de código.
6. Estado vazio de /aulas como no plano.
Rode build e lint.
```

### Prompt 8 — Skill criar-aula

```text
Use a skill skill-creator. Crie a skill do projeto em .claude/skills/criar-aula/SKILL.md.

Descrição: "Cria uma aula em MDX para um tópico do roadmap da Rota. Use quando eu pedir para criar, escrever ou atualizar uma aula."

O que a skill deve fazer:
1. Receber a trilha e o tópico (se faltarem, listar os tópicos de src/conteudo/trilhas e perguntar) e, opcional, o assunto específico da aula.
2. Ler o tópico (resumo, ferramentas) e as aulas que já existem dele, para escolher a próxima ordem e não repetir assunto.
3. Consultar a documentação oficial atual (Context7 ou o site oficial) antes de escrever. Nunca inventar API.
4. Criar conteudo/aulas/<trilha>/<topico>/<NN>-<slug>.mdx com o cabeçalho AulaMeta (publicada: false, atualizadaEm: hoje).
5. Estrutura: Por que isso importa (curto, ligado ao mercado e a vagas) → Conceito, com <Nota> para pegadinhas → Exemplo com código que roda → <Passos> de um exercício → <Exercicio> com desafio e dica → Para ir além (só links oficiais confirmados).
6. Português do Brasil, frases curtas, termos técnicos em inglês quando for o nome usado no mercado. 8 a 15 minutos de leitura.
7. Rodar npm run build e corrigir erros.
8. Terminar dizendo o caminho do arquivo e lembrando: "Revise e troque publicada para true quando estiver bom."
Teste a skill uma vez com o tópico html-semantico e me mostre o resultado, sem publicar.
```

### Prompt 9 — Primeira aula de verdade

```text
/criar-aula trilha fullstack-remoto, tópico <ESCOLHA O TÓPICO QUE VOCÊ ESTÁ ESTUDANDO AGORA>.
Depois de criar, liste 3 pontos da aula que eu devo conferir com mais atenção (afirmações que podem estar erradas ou desatualizadas).
```

### Prompt 10 — SEO e deploy

```text
Leia docs/plano-roadmaps.md, seção "Decisões tomadas". Use o plugin vercel.

1. SEO: metadata e Open Graph em todas as páginas; imagem OG gerada (next/og) com o título da página e "Rota"; src/app/sitemap.ts e src/app/robots.ts; metadataBase a partir de uma variável de ambiente com fallback para o endereço da Vercel.
2. Favicon simples gerado (ícone com a letra R no tom de destaque).
3. Ligue o projeto à Vercel a partir do repositório do GitHub (deploy automático no main e preview nos PRs). Me diga o endereço final.
4. Atualize o README em inglês: o que é, captura de tela, stack, como adicionar uma aula.
Rode build e lint.
```

### Prompt 11 — Revisão de ponta a ponta

```text
Faça uma revisão completa contra docs/plano-roadmaps.md, sem mudar o visual. Use o plugin Playwright para testar no navegador.
1. Siga o "Checklist de testes" e me diga, item por item, o que passou e o que falhou; corrija o que falhou.
2. Confira que todo link e botão leva a algum lugar ou faz algo, no celular (375 px) e no desktop (1280 px).
3. Procure textos em inglês na interface e traduza.
4. Rode npm run build e npm run lint sem erros.
```

### Prompt A — Rotina: nova aula

Use sempre que estudar algo novo.

```text
/criar-aula trilha fullstack-remoto, tópico <topico>, assunto: <o que eu estudei hoje, em uma frase>.
Use estas anotações minhas como base, se ajudarem: <cole suas anotações ou deixe vazio>.
```

Depois: leia a aula, troque `publicada` para `true`, faça commit e push. A Vercel publica sozinha.

### Prompt B — Rotina: nova fonte de estudo

```text
No tópico <topico> da trilha fullstack-remoto, adicione a fonte: <título>, tipo <curso/video/doc…>, <gratuito ou pago>, <url, ou "ainda não comprei">.
Se não houver url, use status 'planejado'. Rode o build.
```

## Testes

### Checklist de testes

- [ ] `npm run build` e `npm run lint` passam sem avisos.
- [ ] Início mostra a trilha com nº de fases, tópicos, aulas e a porcentagem certa.
- [ ] Trilha: 6 fases numeradas 01–06, cada uma com o projeto prático no fim.
- [ ] Abrir e fechar tópico funciona com mouse e com teclado; `aria-expanded` muda.
- [ ] Abrir `/roadmaps/fullstack-remoto#css-moderno` abre e rola até o tópico.
- [ ] Marcar tópico atualiza o contador da fase, a linha, a barra da trilha e o Início.
- [ ] Recarregar mantém o progresso; outra aba aberta atualiza sozinha.
- [ ] `localStorage` com JSON quebrado não derruba o site (começa vazio).
- [ ] "Recomeçar trilha" pede confirmação em linha e só apaga aquela trilha.
- [ ] Fonte "planejada" aparece como "Em breve" e sem link; tópico sem fontes não mostra a seção.
- [ ] Aula com `publicada: false` não aparece em lugar nenhum.
- [ ] Aula com tópico inexistente quebra o build com mensagem clara.
- [ ] Aula: anterior/próxima corretas, "Marcar como lida" persiste e aparece o selo no roadmap.
- [ ] `/aulas` sem aulas mostra o estado vazio.
- [ ] Trilha inexistente e aula inexistente dão 404 em português.
- [ ] Com "reduzir movimento" ligado, nada anima.
- [ ] Sem rolagem horizontal em 375 px; áreas de toque de 44 px.
- [ ] Compartilhar um link mostra título e imagem (Open Graph).

## Depois do MVP

Uma coisa por vez, só quando o MVP estiver no ar:

1. **Segunda trilha** (ex.: Mobile com React Native, puxando do que você faz no Hebbian).
2. **Exportar/importar progresso** em JSON, para trocar de aparelho sem login.
3. **Busca** em tópicos e aulas.
4. **Toque 3D** na página inicial com React Three Fiber (bom para mostrar frontend criativo no portfólio).
5. **Login e sincronização** com Supabase, se pessoas de fora começarem a usar de verdade.

## Pontos em aberto

- **Nome "Rota"** é provisório. Trocar é só mudar o texto no layout e o nome do repositório.
- **Trilha inicial:** os tópicos da tabela "Conteúdo inicial" são uma sugestão baseada no seu perfil (full-stack, interesse em frontend criativo, vaga internacional). Ajuste antes do Prompt 2 se quiser outra vaga-alvo.
- **Aulas geradas por IA** podem ter erro técnico. Como o site é público, toda aula passa por você antes de `publicada: true`.
