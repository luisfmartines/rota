import type { Metadata } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import { Cabecalho } from "@/componentes/Cabecalho";
import { Movimento } from "@/componentes/Movimento";
import { Rodape } from "@/componentes/Rodape";
import "./globals.css";

const fonteSans = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const fonteMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rota",
  description:
    "O roadmap de estudos do Luis rumo a uma vaga remota internacional. Qualquer pessoa pode entrar, seguir as mesmas trilhas e marcar o próprio progresso.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${fonteSans.variable} ${fonteMono.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col font-sans">
        <noscript>
          <style>{`[data-entra-na-tela]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-20 focus:flex focus:min-h-11 focus:items-center focus:rounded focus:bg-destaque focus:px-4 focus:font-bold focus:text-fundo"
        >
          Pular para o conteúdo
        </a>
        <Cabecalho />
        <Movimento>{children}</Movimento>
        <Rodape />
      </body>
    </html>
  );
}
