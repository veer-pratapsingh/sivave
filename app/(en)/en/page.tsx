import { pageMetadata } from "../../document";
import { Home } from "../../home";

export const metadata = pageMetadata(
  "en",
  "Sivave | Websites, design and content for businesses",
  "We build digital experiences that grow businesses: strategy, design, development and content for every industry.",
);

export default function Page() {
  return <Home lang="en" />;
}
