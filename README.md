# MDX Docs Kit

Site de documentação em Next.js e MDX com guias, índice de seções, notas em React e links para editar o conteúdo no GitHub.

![Guia em MDX com navegação lateral, índice de seções e uma nota em React](preview.png)

Com Node.js 20.9+ e pnpm:

```sh
pnpm install
pnpm dev
```

Abra [localhost:3000](http://localhost:3000). Use `pnpm build` para exportar o site para `out/`. Os guias de exemplo mostram como editar uma página e reaproveitar componentes.

Adaptação independente do meu [PR #33 no Slynx Web](https://github.com/Slynx-Language/slynx-web/pull/33), uma proposta de documentação com MDX e âncoras geradas por `rehype-slug`. Licença e créditos em [LICENSE](LICENSE).
