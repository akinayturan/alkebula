import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: {
    default: site.journal.name,
    template: `%s | ${site.journal.acronym}`,
  },
  description:
    "Alkebulan: A Journal of West and East African Studies is an international, open access journal published twice yearly by the Department of Philosophy at the University of Calabar, Nigeria.",
  keywords: site.journal.keywords,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
