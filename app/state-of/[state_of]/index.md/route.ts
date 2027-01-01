import { loadStateOf, type StateOfParams } from "@/content/data";

export { generateStaticParams } from "../page";
export const dynamic = "force-static";

export async function GET(_: Request, { params }: StateOfParams) {
  const { source } = await loadStateOf((await params).state_of);

  return new Response(source, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
