# Rota

Site pessoal e aberto de roadmaps de estudo com aulas: trilhas → fases → tópicos → projeto prático.
Público, sem login nem banco de dados; o progresso fica no `localStorage` de cada navegador.

## Stack

| Camada | Escolha |
| --- | --- |
| Framework | Next.js 16, App Router, TypeScript |
| Estilo | Tailwind CSS v4 |
| Aulas | Arquivos `.mdx` com cabeçalho (frontmatter), validados com Zod |
| Animação | Motion (motion.dev) |
| Código nas aulas | Shiki, no build |
| Deploy | Vercel |

## Comandos

- `npm run dev`: servidor local
- `npm run build`: build de produção
- `npm run lint`: ESLint

## Pastas

| Caminho | O que tem |
| --- | --- |
| `docs/plano-roadmaps.md` | Plano completo do projeto (os prompts citam as seções pelo título) |
| `src/conteudo/tipos.ts` | Tipos `Trilha`, `Fase`, `Topico`, `Recurso`, `AulaMeta` |
| `src/conteudo/trilhas/fullstack-remoto.ts` | A trilha inicial |
| `src/conteudo/trilhas/index.ts` | Lista de trilhas + funções `getTrilhas()`, `getTrilha(id)`, `getTopico(trilha, topico)` |
| `src/conteudo/aulas.ts` | Lê os `.mdx`, valida o cabeçalho com Zod, `getAulas()`, `getAulasDoTopico()`, `getAula()` |
| `conteudo/aulas/<trilha>/<topico>/<NN-slug>.mdx` | As aulas |
| `src/progresso/` | `useProgresso()` e helpers do `localStorage` |
| `src/componentes/roadmap/` | `CabecalhoTrilha`, `Fase`, `TopicoCard`, `RecursoCard`, `ProjetoPratico`, `BarraProgresso` |
| `src/componentes/aula/` | Componentes usados dentro do MDX: `Nota`, `Passos`, `Exercicio` |
| `src/app/` | Rotas: `/`, `/roadmaps/[trilha]`, `/aulas`, `/aulas/[trilha]/[topico]/[aula]` |
| `.claude/skills/criar-aula/SKILL.md` | Skill do projeto para gerar aulas |

## Regras

- Consulte o Context7 antes de usar APIs de Next.js, Tailwind, Motion ou MDX.
- Server Components por padrão; `'use client'` só onde há interação (progresso, accordion).
- Componentes nunca leem arquivos direto: usam `src/conteudo/`.
- Interface e aulas em português do Brasil. Nomes de código em português, como no plano; commits e README em inglês.
- Toda animação respeita `prefers-reduced-motion`.
- Nunca invente links de fontes. Sem link verificado, use status `'planejado'` sem `url`.
- Mudou o formato do progresso? Suba a versão da chave e migre os dados antigos.
- Antes de dizer que terminou, rode `npm run build` e `npm run lint`.
