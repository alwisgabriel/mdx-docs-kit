import Link from "next/link";

const pages = [
  { href: "/", title: "Primeiros passos", source: "app/primeiros-passos.mdx" },
  { href: "/componentes/", title: "Componentes em MDX", source: "app/componentes/componentes.mdx" },
] as const;

export function DocsPage({ page, sections, children }: {
  page: (typeof pages)[number]["href"];
  sections: readonly { id: string; title: string }[];
  children: React.ReactNode;
}) {
  const index = pages.findIndex(({ href }) => href === page);
  const current = pages[index];
  const previous = pages[index - 1];
  const next = pages[index + 1];

  return (
    <>
      <header className="masthead">
        <Link className="wordmark" href="/">MDX Docs Kit</Link>
        <a href="https://github.com/alwisgabriel/mdx-docs-kit">GitHub</a>
      </header>
      <div className="layout">
        <nav className="chapters" aria-label="Guias">
          <p className="nav-title">Guias</p>
          {pages.map(({ href, title }) => (
            <Link key={href} href={href} aria-current={href === page ? "page" : undefined}>{title}</Link>
          ))}
        </nav>
        <main className="article">
          <h1>{current.title}</h1>
          <nav className="contents" aria-label="Nesta página">
            {sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          </nav>
          {children}
          <footer className="article-footer">
            <a href={`https://github.com/alwisgabriel/mdx-docs-kit/edit/main/${current.source}`}>Editar no GitHub</a>
            {previous && <Link href={previous.href}>{previous.title}</Link>}
            {next && <Link href={next.href}>{next.title}</Link>}
          </footer>
        </main>
      </div>
    </>
  );
}
