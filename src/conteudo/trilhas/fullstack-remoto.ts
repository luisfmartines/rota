import type { Recurso, Trilha } from "../tipos";

/** Documentação oficial, gratuita e com o endereço já conferido. */
function doc(titulo: string, url: string): Recurso {
  return { titulo, tipo: "doc", url, gratuito: true, status: "disponivel" };
}

export const fullstackRemoto: Trilha = {
  id: "fullstack-remoto",
  titulo: "Full-stack remoto internacional",
  descricao:
    "O que estudar, e em que ordem, para chegar a uma vaga full-stack remota em uma empresa de fora.",
  fases: [
    {
      id: "fundamentos-da-web",
      numero: 1,
      titulo: "Fundamentos da web",
      descricao: "HTML, CSS e JavaScript bem feitos antes de framework.",
      topicos: [
        {
          id: "html-semantico",
          titulo: "HTML semântico",
          resumo:
            "HTML semântico é usar cada tag pelo que ela significa: botão é button, menu é nav, título é h1 a h6. Isso dá de graça navegação por teclado, leitura por leitores de tela e uma base melhor para SEO. Em vagas remotas, seu código é lido por gente que não está ao seu lado, e uma marcação clara se explica sozinha.",
          ferramentas: ["header, nav, main", "form e label", "DevTools", "Validador do W3C"],
          recursos: [
            doc("MDN: Structuring content with HTML", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content"),
            doc("MDN: HTML elements reference", "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements"),
          ],
        },
        {
          id: "css-moderno",
          titulo: "CSS moderno: flexbox e grid",
          resumo:
            "Flexbox organiza itens em uma direção; grid organiza em linhas e colunas ao mesmo tempo. Com os dois, você monta quase qualquer layout responsivo sem gambiarra. Transformar um design em tela é tarefa comum em testes práticos de vagas de frontend, e saber CSS de verdade ajuda mesmo quando o time usa Tailwind.",
          ferramentas: ["Flexbox", "Grid", "Media queries", "Container queries", "DevTools"],
          recursos: [
            doc("MDN: CSS layout", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout"),
            doc("web.dev: Learn CSS", "https://web.dev/learn/css"),
          ],
        },
        {
          id: "javascript-moderno",
          titulo: "JavaScript moderno",
          resumo:
            "É a linguagem por trás de tudo o que vem depois: React, Node.js e TypeScript. Foque em funções, arrays e objetos, módulos e código assíncrono com async/await. Entrevistas técnicas costumam cobrar JavaScript puro, então entender a linguagem vale mais do que decorar um framework.",
          ferramentas: ["async/await", "Módulos ES", "Métodos de array", "fetch", "DevTools"],
          recursos: [
            doc("MDN: JavaScript Guide", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"),
          ],
        },
        {
          id: "git-e-github",
          titulo: "Git e GitHub",
          resumo:
            "Git guarda o histórico do código; GitHub é onde o time revisa e junta o trabalho. Aprenda a criar branches, escrever commits claros e abrir pull requests fáceis de revisar. Em time remoto, boa parte da conversa acontece no pull request, e escrever bem ali conta tanto quanto o código.",
          ferramentas: ["Git", "GitHub", "Pull requests", "GitHub CLI"],
          recursos: [
            doc("GitHub Docs: Get started", "https://docs.github.com/en/get-started"),
            doc("GitHub Docs: GitHub flow", "https://docs.github.com/en/get-started/using-github/github-flow"),
          ],
        },
        {
          id: "acessibilidade-basica",
          titulo: "Acessibilidade básica",
          resumo:
            "Acessibilidade é garantir que qualquer pessoa consiga usar o site, inclusive só com teclado ou com leitor de tela. O básico cobre contraste, foco visível, textos alternativos e rótulos em formulários. Muitas empresas de fora precisam cumprir leis e normas sobre isso, então é um conhecimento que diferencia candidatos.",
          ferramentas: ["WCAG", "ARIA", "Lighthouse", "axe DevTools", "NVDA"],
          recursos: [
            doc("MDN: Accessibility on the web", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility"),
            doc("web.dev: Learn Accessibility", "https://web.dev/learn/accessibility"),
          ],
        },
      ],
      projeto: {
        titulo: "Landing page acessível e responsiva",
        descricao:
          "Crie uma página de apresentação só com HTML, CSS e um pouco de JavaScript. Ela deve funcionar bem no celular e poder ser usada inteira pelo teclado.",
      },
    },
    {
      id: "react-e-typescript",
      numero: 2,
      titulo: "React e TypeScript",
      descricao: "A base para construir interfaces que crescem sem virar bagunça.",
      topicos: [
        {
          id: "typescript-essencial",
          titulo: "TypeScript essencial",
          resumo:
            "TypeScript é JavaScript com tipos, que apontam erros antes de o código rodar. Comece por tipos de objetos, uniões, funções e generics simples. Muitas vagas de React pedem TypeScript, e os tipos também servem de documentação para um time espalhado por vários fusos.",
          ferramentas: ["TypeScript", "tsconfig.json", "Uniões", "Generics"],
          recursos: [
            doc("TypeScript: The TypeScript Handbook", "https://www.typescriptlang.org/docs/handbook/intro.html"),
            doc("React: Using TypeScript", "https://react.dev/learn/typescript"),
          ],
        },
        {
          id: "componentes-e-props",
          titulo: "Componentes e props",
          resumo:
            "Componentes são os blocos da interface, e props são os dados que cada bloco recebe. A habilidade principal é dividir uma tela em partes pequenas, com responsabilidades claras. É o primeiro assunto que uma entrevista de React costuma explorar, porque mostra como você organiza o código.",
          ferramentas: ["JSX", "Props", "children", "React DevTools"],
          recursos: [
            doc("React: Your First Component", "https://react.dev/learn/your-first-component"),
            doc("React: Passing Props to a Component", "https://react.dev/learn/passing-props-to-a-component"),
          ],
        },
        {
          id: "estado-e-efeitos",
          titulo: "Estado e efeitos",
          resumo:
            "Estado é o que a tela lembra entre uma interação e outra; efeitos ligam o componente a algo fora do React, como um timer ou uma API do navegador. O ponto difícil é saber quando não usar um efeito. Esse critério aparece bastante em code review e em entrevistas técnicas.",
          ferramentas: ["useState", "useReducer", "useEffect", "Context", "React DevTools"],
          recursos: [
            doc("React: Managing State", "https://react.dev/learn/managing-state"),
            doc("React: Synchronizing with Effects", "https://react.dev/learn/synchronizing-with-effects"),
          ],
        },
        {
          id: "nextjs-app-router",
          titulo: "Next.js App Router",
          resumo:
            "Next.js é um framework que soma ao React rotas, renderização no servidor e otimizações prontas. No App Router, cada pasta vira uma rota, e os componentes rodam no servidor por padrão. Ele é pedido em muitas vagas de React e permite publicar um projeto completo sozinho.",
          ferramentas: ["Next.js", "Server Components", "Layouts", "Rotas dinâmicas", "Vercel"],
          recursos: [
            doc("Next.js: App Router", "https://nextjs.org/docs/app"),
            { titulo: "Learn Next.js", tipo: "curso", url: "https://nextjs.org/learn", gratuito: true, status: "disponivel" },
          ],
        },
        {
          id: "busca-de-dados-e-cache",
          titulo: "Busca de dados e cache",
          resumo:
            "Quase toda tela mostra dados que vêm de outro lugar, e é preciso tratar carregamento, erro e atualização. Cache é guardar uma resposta para não buscá-la de novo, e o desafio é saber quando ela ficou velha. Explicar essas escolhas mostra que você pensa em produto real, não só em tutorial.",
          ferramentas: ["fetch", "Suspense", "Server Actions", "TanStack Query"],
          recursos: [
            doc("Next.js: Fetching Data", "https://nextjs.org/docs/app/getting-started/fetching-data"),
            doc("Next.js: Caching", "https://nextjs.org/docs/app/getting-started/caching"),
          ],
        },
      ],
      projeto: {
        titulo: "App de tarefas em Next.js com deploy",
        descricao:
          "Construa um app para criar, editar e concluir tarefas, com TypeScript do começo ao fim. Publique em um endereço que qualquer pessoa possa abrir.",
      },
    },
    {
      id: "frontend-criativo",
      numero: 3,
      titulo: "Frontend criativo",
      descricao: "Movimento e 3D para criar interfaces que as pessoas lembram.",
      topicos: [
        {
          id: "animacoes-com-css",
          titulo: "Animações com CSS",
          resumo:
            "Transições e keyframes resolvem boa parte das animações de interface sem nenhuma biblioteca. Aprenda duração, curvas de aceleração e como respeitar quem prefere menos movimento. Esse cuidado aparece logo na primeira visita ao seu portfólio.",
          ferramentas: ["transition", "@keyframes", "transform", "prefers-reduced-motion"],
          recursos: [
            doc("MDN: Using CSS animations", "https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Animations/Using"),
            doc("web.dev: Animations", "https://web.dev/learn/css/animations"),
          ],
        },
        {
          id: "motion",
          titulo: "Motion",
          resumo:
            "Motion é uma biblioteca de animação que combina bem com React: você descreve o estado final e ela cuida do caminho. É prática para animar entrada e saída de elementos e mudanças de layout, que são trabalhosas só com CSS. Serve bem a produtos em React que precisam de interações caprichadas.",
          ferramentas: ["Motion", "AnimatePresence", "Animações de layout", "useReducedMotion"],
          recursos: [
            doc("Motion: Get started with React", "https://motion.dev/docs/react"),
            doc("Motion: React scroll animation", "https://motion.dev/docs/react-scroll-animations"),
          ],
        },
        {
          id: "gsap-e-scrolltrigger",
          titulo: "GSAP e ScrollTrigger",
          resumo:
            "GSAP é uma biblioteca para animações em sequência, com controle fino do tempo. O plugin ScrollTrigger liga essas animações à rolagem da página. É uma ferramenta conhecida em agências e sites de marca, um caminho possível para trabalhos remotos e freelas internacionais.",
          ferramentas: ["GSAP", "Timeline", "ScrollTrigger", "useGSAP"],
          recursos: [
            doc("GSAP: Docs", "https://gsap.com/docs/v3/"),
            doc("GSAP: ScrollTrigger", "https://gsap.com/docs/v3/Plugins/ScrollTrigger/"),
          ],
        },
        {
          id: "threejs-o-basico",
          titulo: "Three.js: o básico",
          resumo:
            "Three.js permite mostrar cenas 3D no navegador sem escrever WebGL na mão. O começo é entender cena, câmera, luz, geometria e material. Poucos candidatos de frontend têm algo em 3D para mostrar, então até um projeto pequeno chama atenção.",
          ferramentas: ["Three.js", "WebGL", "glTF", "OrbitControls", "Blender"],
          recursos: [
            doc("Three.js: Manual", "https://threejs.org/manual/"),
            doc("Three.js: Docs", "https://threejs.org/docs/"),
          ],
        },
        {
          id: "react-three-fiber",
          titulo: "React Three Fiber",
          resumo:
            "React Three Fiber permite escrever cenas do Three.js como componentes React. Você reaproveita o que já sabe de props, estado e composição para montar o 3D. Ele une duas habilidades em um projeto só e facilita colocar 3D dentro de um site React que já existe.",
          ferramentas: ["React Three Fiber", "drei", "useFrame", "Three.js"],
        },
        {
          id: "performance-de-animacao",
          titulo: "Performance de animação",
          resumo:
            "Uma animação bonita que trava piora o site. Para manter 60 quadros por segundo, prefira animar transform e opacity e meça antes de otimizar. Nem todo usuário tem um aparelho potente, e saber encontrar a causa de uma lentidão é útil em qualquer vaga de frontend.",
          ferramentas: ["DevTools Performance", "transform e opacity", "requestAnimationFrame", "will-change"],
          recursos: [
            doc("web.dev: High-performance CSS animations", "https://web.dev/articles/animations-guide"),
            doc("web.dev: Rendering performance", "https://web.dev/articles/rendering-performance"),
          ],
        },
      ],
      projeto: {
        titulo: "Seção hero 3D interativa no portfólio",
        descricao:
          "Crie a abertura do seu portfólio com uma cena 3D que reage ao mouse ou à rolagem. Ela deve rodar bem no celular e ter uma versão parada para quem prefere menos movimento.",
      },
    },
    {
      id: "backend-e-dados",
      numero: 4,
      titulo: "Backend e dados",
      descricao: "APIs, banco de dados e login para o app funcionar de ponta a ponta.",
      topicos: [
        {
          id: "nodejs-e-apis-rest",
          titulo: "Node.js e APIs REST",
          resumo:
            "Node.js roda JavaScript no servidor, e uma API REST é um jeito comum de o frontend conversar com ele. Aprenda métodos HTTP, códigos de status, rotas e tratamento de erros. É o que transforma um perfil de frontend em full-stack sem precisar trocar de linguagem.",
          ferramentas: ["Node.js", "Express", "HTTP", "Postman"],
          recursos: [
            doc("MDN: Express web framework", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Express_Nodejs"),
            doc("MDN: HTTP", "https://developer.mozilla.org/en-US/docs/Web/HTTP"),
          ],
        },
        {
          id: "sql-e-postgres",
          titulo: "SQL e Postgres",
          resumo:
            "SQL é a linguagem para consultar bancos relacionais, e Postgres é um dos mais usados. Entenda tabelas, relações, joins e índices antes de depender de um ORM. SQL muda pouco com os anos e aparece em entrevistas de backend e de full-stack.",
          ferramentas: ["PostgreSQL", "Joins", "Índices", "Migrations"],
          recursos: [
            doc("Supabase: Database", "https://supabase.com/docs/guides/database/overview"),
          ],
        },
        {
          id: "autenticacao",
          titulo: "Autenticação",
          resumo:
            "Autenticação confirma quem é a pessoa; autorização decide o que ela pode fazer. Aprenda como funcionam sessões, cookies, tokens e login com Google ou GitHub. Erros aqui expõem dados de usuários, e por isso as empresas valorizam quem entende os riscos e prefere soluções testadas.",
          ferramentas: ["Cookies", "Sessões", "JWT", "OAuth", "Supabase Auth"],
          recursos: [
            doc("Next.js: Authentication", "https://nextjs.org/docs/app/guides/authentication"),
            doc("Supabase: Auth", "https://supabase.com/docs/guides/auth"),
          ],
        },
        {
          id: "validacao-com-zod",
          titulo: "Validação com Zod",
          resumo:
            "TypeScript só confere tipos enquanto você programa; dados vindos de formulários e APIs precisam ser conferidos com o app rodando. Com Zod, você descreve o formato esperado uma vez e ganha a validação e o tipo juntos. É um hábito simples que evita bugs e mostra cuidado com segurança.",
          ferramentas: ["Zod", "safeParse", "z.infer", "Validação de formulários"],
        },
        {
          id: "supabase",
          titulo: "Supabase",
          resumo:
            "Supabase junta Postgres, login, arquivos e APIs em um serviço só. Com ele, você coloca um produto completo no ar sem cuidar de servidor. A parte essencial são as regras de acesso por linha (RLS), que protegem os dados de cada usuário. É um bom jeito de ter projetos reais para mostrar.",
          ferramentas: ["Supabase", "Row Level Security", "Supabase CLI", "Storage"],
          recursos: [
            doc("Supabase: Use Supabase with Next.js", "https://supabase.com/docs/guides/getting-started/quickstarts/nextjs"),
            doc("Supabase: Row Level Security", "https://supabase.com/docs/guides/database/postgres/row-level-security"),
          ],
        },
      ],
      projeto: {
        titulo: "API com login para o app da fase 02",
        descricao:
          "Dê ao app de tarefas um banco de dados, login e validação das entradas. Cada pessoa só pode ver e mudar as próprias tarefas.",
      },
    },
    {
      id: "qualidade-e-entrega",
      numero: 5,
      titulo: "Qualidade e entrega",
      descricao: "Testes, automação e velocidade para publicar com confiança.",
      topicos: [
        {
          id: "testes-com-vitest",
          titulo: "Testes com Vitest",
          resumo:
            "Testes unitários conferem partes pequenas do código em segundos, e Vitest é uma ferramenta rápida para isso. Comece pelas regras de negócio, onde um erro custa mais caro. Em time remoto, os testes deixam outra pessoa mudar seu código sem precisar esperar você acordar.",
          ferramentas: ["Vitest", "Testing Library", "Mocks", "Cobertura"],
          recursos: [
            doc("Vitest: Getting Started", "https://vitest.dev/guide/"),
            doc("Next.js: Vitest", "https://nextjs.org/docs/app/guides/testing/vitest"),
          ],
        },
        {
          id: "testes-e2e-com-playwright",
          titulo: "Testes E2E com Playwright",
          resumo:
            "Testes de ponta a ponta abrem o navegador e usam o site como uma pessoa usaria. Playwright faz isso no Chromium, no Firefox e no WebKit. Poucos testes bem escolhidos, como login e o fluxo principal, já evitam muitos problemas e deixam seu portfólio mais profissional.",
          ferramentas: ["Playwright", "Locators", "Trace Viewer", "Codegen"],
          recursos: [
            doc("Playwright: Installation", "https://playwright.dev/docs/intro"),
            doc("Playwright: Best Practices", "https://playwright.dev/docs/best-practices"),
          ],
        },
        {
          id: "ci-com-github-actions",
          titulo: "CI com GitHub Actions",
          resumo:
            "Integração contínua (CI) roda lint, testes e build sozinha a cada push. GitHub Actions faz isso dentro do próprio repositório, com um arquivo de configuração. Assim o time descobre problemas antes do merge, o que é ainda mais importante quando cada pessoa trabalha em um horário.",
          ferramentas: ["GitHub Actions", "YAML", "Secrets", "Proteção de branch"],
          recursos: [
            doc("GitHub Docs: Quickstart for GitHub Actions", "https://docs.github.com/en/actions/get-started/quickstart"),
            doc("GitHub Docs: GitHub Actions", "https://docs.github.com/en/actions"),
          ],
        },
        {
          id: "core-web-vitals",
          titulo: "Core Web Vitals",
          resumo:
            "São três medidas da experiência real de uso: velocidade para carregar (LCP), resposta às interações (INP) e estabilidade visual (CLS). Aprenda a medir, achar a causa e comparar antes e depois. Números assim deixam seu currículo mais concreto do que dizer apenas que otimizou o site.",
          ferramentas: ["LCP, INP e CLS", "Lighthouse", "PageSpeed Insights", "DevTools Performance"],
          recursos: [
            doc("web.dev: Web Vitals", "https://web.dev/articles/vitals"),
            doc("web.dev: Core Web Vitals", "https://web.dev/explore/learn-core-web-vitals"),
          ],
        },
      ],
      projeto: {
        titulo: "CI com testes no app da fase 02",
        descricao:
          "Adicione testes unitários e um teste de ponta a ponta ao app de tarefas. Faça tudo rodar a cada pull request e bloqueie o merge quando algo falhar.",
      },
    },
    {
      id: "carreira-remota",
      numero: 6,
      titulo: "Carreira remota",
      descricao: "Mostrar o que você sabe, em inglês, e entender como a contratação funciona.",
      topicos: [
        {
          id: "ingles-tecnico",
          titulo: "Inglês técnico",
          resumo:
            "O objetivo não é falar sem sotaque, e sim entender e ser entendido. Comece lendo documentação, passe a escrever commits e pull requests em inglês e pratique explicar seus projetos em voz alta. Em times remotos muita coisa é escrita, então escrever com clareza já leva você longe.",
          ferramentas: ["Documentação em inglês", "Pull requests em inglês", "Anki", "Gravar a própria voz"],
        },
        {
          id: "portfolio-e-github",
          titulo: "Portfólio e GitHub",
          resumo:
            "Seu portfólio precisa mostrar rápido o que você faz e provar com projetos no ar. Dois ou três projetos bem acabados, com README claro em inglês, valem mais do que dez pela metade. Para quem contrata de longe, é uma das poucas formas de ver seu trabalho antes da conversa.",
          ferramentas: ["README de perfil", "Repositórios fixados", "Estudos de caso", "Vercel"],
          recursos: [
            doc("GitHub Docs: Managing your profile README", "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme"),
          ],
        },
        {
          id: "curriculo-e-linkedin-em-ingles",
          titulo: "Currículo e LinkedIn em inglês",
          resumo:
            "Um currículo para fora costuma ser curto, sem foto nem dados pessoais, e focado em resultados. Troque listas de tarefas por frases com ação, tecnologia e impacto. No LinkedIn, título e resumo em inglês ajudam recrutadores de outros países a encontrar você nas buscas.",
          ferramentas: ["LinkedIn", "Currículo de 1 página", "Verbos de ação", "Palavras-chave da vaga"],
        },
        {
          id: "entrevistas-tecnicas",
          titulo: "Entrevistas técnicas",
          resumo:
            "O processo costuma misturar conversa inicial, exercício de código, projeto prático e perguntas sobre experiências passadas. Treine pensar em voz alta, porque seu raciocínio conta tanto quanto a resposta. Simular entrevistas em inglês antes diminui o nervosismo na hora que vale.",
          ferramentas: ["LeetCode", "Método STAR", "Entrevistas simuladas", "System design básico"],
        },
        {
          id: "contratacao-internacional",
          titulo: "Contratação internacional",
          resumo:
            "Muitas empresas de fora contratam brasileiros como prestadores de serviço (contractors), não como CLT. Isso muda impostos, férias, benefícios e a forma de receber em outra moeda. Entenda o contrato antes de comparar salários e converse com um contador, porque as regras dependem do seu caso.",
          ferramentas: ["Contrato de contractor", "Invoice", "Deel", "Wise", "Contador"],
        },
      ],
      projeto: {
        titulo: "Candidatar-se a 5 vagas remotas",
        descricao:
          "Escolha cinco vagas que combinem com você e adapte o currículo para cada uma. Anote as respostas e o que melhorar na próxima rodada.",
      },
    },
  ],
};
