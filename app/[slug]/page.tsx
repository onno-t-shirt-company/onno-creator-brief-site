import { notFound } from "next/navigation";
import { BriefPage } from "../brief-page";
import { getPages } from "../content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const dynamic = "force-static";

export function generateStaticParams() {
  return getPages().filter(({ slug }) => slug !== "home").map(({ slug }) => ({ slug }));
}

async function getPage(params: Props["params"]) {
  const { slug } = await params;
  const page = getPages().find((page) => page.slug === slug && slug !== "home");
  if (!page) notFound();
  return page;
}

export async function generateMetadata({ params }: Props) {
  const { title, description } = await getPage(params);
  return { title, description };
}

export default async function Page({ params }: Props) {
  return <BriefPage page={await getPage(params)} />;
}
