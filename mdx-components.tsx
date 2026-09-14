import "katex/dist/katex.min.css";

import type { MDXComponents } from "mdx/types";

import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
import remarkGfm from "remark-gfm";
import { ExportedImage } from "@/components/img";
import { visit } from "unist-util-visit";
import slugify from "slugify";

function anchorTitle(h: string, hasSlug: boolean) {
  const Title = `${h}`;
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

export async function renderMDX<T>(source: string, prefix: string) {
  return compileMDX<T>({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkMath, remarkGfm, [remarkImage, { prefix }]],
        rehypePlugins: [
          rehypeKatex as any,
          rehypeSlug,
          [rehypeAutolinkHeadings, { behaviour: "wrap" }],
          [
            rehypePrettyCode,
            {
              theme: "github-light",
            },
          ],
        ],
      },
    },
    components,
  });
}

export function useMDXComponents(originals: MDXComponents): MDXComponents {
  return {
    ...originals,
    ...components,
  };
}
