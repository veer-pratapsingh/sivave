import { Document } from "../document";

export { viewport } from "../document";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Document lang="en">{children}</Document>;
}
