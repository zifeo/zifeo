import "katex/dist/katex.min.css";

import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import slugify from "slugify";
import { visit } from "unist-util-visit";
import { VFile } from "vfile";
import { matter } from "vfile-matter";
import { ExportedImage } from "@/components/img";

function anchorTitle(h: string, hasSlug: boolean) {
  const Title = `${h}`;
  // biome-ignore lint/correctness/noComponentHookFactories: only called at module scope, so identities are stable
  const Heading = ({ children, ...props }: any) => {
    if (props.id === "footnote-label") {
      return (
        <span id={props.id} className="sr-only">
          References
        </span>
      );
    }

    if (!hasSlug) {
      return <Title {...props}>{children}</Title>;
    }

    const text =
      typeof children === "string"
        ? children
        : children.filter((c: any) => typeof c === "string").join(" ");
    const slug = slugify(text);

    return (
      <Title {...props}>
        {children}{" "}
        <a id={slug} href={`#${slug}`}>
          #
        </a>
      </Title>
    );
  };
  Heading.displayName = `AnchorTitle(${h})`;
  return Heading;
}

const components = {
  h1: anchorTitle("h2", false),
  h2: anchorTitle("h3", true),
  h3: anchorTitle("h4", true),
  a: ({ href, ...props }: any) => {
    const external =
      typeof href === "string" &&
      (href.startsWith("https://") || href.startsWith("http://"));

    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...props}
      />
    );
  },
  ul: (props: any) => <ul className="list-disc ml-4 mt-4" {...props} />,
  ol: (props: any) => <ol className="list-decimal ml-4 mt-4" {...props} />,

  img: (props: any) => <ExportedImage {...props} />,
};

const remarkImage: any = ({ prefix }: Record<string, unknown>) => {
  return (tree: any) => {
    visit(tree, { name: "img" }, (node) => {
      for (const attr of node.attributes) {
        if (attr.name === "src" && !attr.value.startsWith("/")) {
          attr.value = `${prefix}/${attr.value}`;
        }
      }
    });
  };
};

export async function renderMDX<T>(
  source: string,
  prefix: string,
  format: "md" | "mdx" = "mdx",
) {
  const file = new VFile(source);
  matter(file, { strip: true });

  const { default: Content } = await evaluate(file, {
    ...runtime,
    format,
    remarkPlugins: [remarkMath, remarkGfm, [remarkImage, { prefix }]],
    rehypePlugins: [
      rehypeKatex,
      rehypeSlug,
      [rehypeAutolinkHeadings, { behaviour: "wrap" }],
      [rehypePrettyCode, { theme: "github-light-default" }],
    ],
  });

  return {
    content: <Content components={components} />,
    frontmatter: file.data.matter as T,
  };
}
