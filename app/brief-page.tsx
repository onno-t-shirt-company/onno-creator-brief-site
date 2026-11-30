import Markdown from "react-markdown";
import type { getPages } from "./content";

export function BriefPage({ page }: { page: ReturnType<typeof getPages>[number] }) {
  return (
    <main>
      <header className="hero">
        <p className="wordmark">ONNO</p>
        <h1>{page.title}</h1>
      </header>
      <article className="reading">
        <Markdown>{page.content}</Markdown>
      </article>
    </main>
  );
}
