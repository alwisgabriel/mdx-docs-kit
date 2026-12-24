import createMDX from "@next/mdx";

const withMDX = createMDX({ options: { rehypePlugins: ["rehype-slug"] } });

export default withMDX({
  output: "export",
  trailingSlash: true,
  pageExtensions: ["ts", "tsx", "mdx"],
});
