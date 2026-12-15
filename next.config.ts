import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withMDX = createMDX({
  options: {
    // Pelo nome: o Turbopack só aceita opções serializáveis.
    // O remark-frontmatter só tira o cabeçalho do texto; quem o lê e valida é
    // src/conteudo/aulas.ts.
    remarkPlugins: ["remark-frontmatter"],
    rehypePlugins: [
      [
        "@shikijs/rehype",
        { theme: "github-dark-default", lazy: true, defaultLanguage: "text" },
      ],
    ],
  },
});

export default withMDX(nextConfig);
