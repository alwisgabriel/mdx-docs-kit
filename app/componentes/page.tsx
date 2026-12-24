import type { Metadata } from "next";
import { DocsPage } from "../docs-page";
import Content from "./componentes.mdx";

export const metadata: Metadata = { title: "Componentes em MDX" };

const sections = [
  { id: "bloco-de-nota", title: "Bloco de nota" },
  { id: "títulos-e-âncoras", title: "Títulos e âncoras" },
] as const;

export default function Page() {
  return <DocsPage page="/componentes/" sections={sections}><Content /></DocsPage>;
}
