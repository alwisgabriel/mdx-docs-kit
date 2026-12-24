import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: { default: "MDX Docs Kit", template: "%s | MDX Docs Kit" },
  description: "Documentação em MDX com navegação entre guias e índice de seções.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
