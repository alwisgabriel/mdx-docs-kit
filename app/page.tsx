import { DocsPage } from "./docs-page";
import Content from "./primeiros-passos.mdx";

const sections = [
  { id: "rodar-o-projeto", title: "Rodar o projeto" },
  { id: "editar-um-guia", title: "Editar um guia" },
] as const;

export default function Page() {
  return <DocsPage page="/" sections={sections}><Content /></DocsPage>;
}
