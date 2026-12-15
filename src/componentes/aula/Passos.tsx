import type { ReactNode } from "react";

/** Envolve uma lista numerada do Markdown e dá destaque aos números. */
export function Passos({ children }: { children: ReactNode }) {
  return (
    <div className="mt-8 [&>ol]:mt-0 [&>ol]:space-y-6 [&>ol>li]:marker:font-bold [&>ol>li]:marker:text-destaque">
      {children}
    </div>
  );
}
