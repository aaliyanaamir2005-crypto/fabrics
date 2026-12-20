import type { Metadata } from "next";
import { config } from "@fortawesome/fontawesome-svg-core";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "@fortawesome/fontawesome-svg-core/styles.css";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/plus-jakarta-sans";
import "../styles/globals.css";
import "../styles/buttons.css";

config.autoAddCss = false;

export const metadata: Metadata = {
  title: "Aevora Atelier — Textiles with intention",
  description: "Considered fabrics, made in partnership with European mills."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
