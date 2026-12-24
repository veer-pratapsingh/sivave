import { pageMetadata } from "../document";
import { Home } from "../home";

export const metadata = pageMetadata(
  "de",
  "Sivave | Websites, Design und Content für Unternehmen",
  "Wir schaffen digitale Erlebnisse, mit denen Unternehmen wachsen: Strategie, Design, Entwicklung und Content für jede Branche.",
);

export default function Page() {
  return <Home lang="de" />;
}
