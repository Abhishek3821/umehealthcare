import type { Metadata } from "next";
import { Gabarito, Mukta } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { site } from "@/lib/site";
import "./globals.css";

const gabarito = Gabarito({ variable: "--font-gabarito", subsets: ["latin"] });
const mukta = Mukta({ variable: "--font-mukta", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: surgery enquiries across a hospital network`, template: `%s | ${site.name}` },
  description: "Send one enquiry for breast surgery, rhinoplasty, liposuction, lipoma, piles or fistula surgery at hospitals in the UmeHealthTech network.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${gabarito.variable} ${mukta.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style></noscript>
        <a href="#main" className="sr-only z-30 bg-white p-3 focus:not-sr-only focus:absolute">Skip to content</a>
        <Motion>
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </Motion>
      </body>
    </html>
  );
}
