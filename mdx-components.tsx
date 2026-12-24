import type { MDXComponents } from "mdx/types";

function Note({ children }: { children: React.ReactNode }) {
  return <aside className="note">{children}</aside>;
}

export function useMDXComponents(): MDXComponents {
  return { Note };
}
