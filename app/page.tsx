import { BriefPage } from "./brief-page";
import { getPages } from "./content";

function getHome() {
  const home = getPages().find(({ slug }) => slug === "home");
  if (!home) throw new Error("Missing content/home.md");
  return home;
}

export function generateMetadata() {
  const { title, description } = getHome();
  return { title, description };
}

export default function Home() {
  return <BriefPage page={getHome()} />;
}
