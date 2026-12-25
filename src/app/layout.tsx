import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { ViewTransition } from "react";
import { ActionBar } from "@/components/ActionBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { site } from "@/lib/site";
import "./globals.css";

const grotesk = Schibsted_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: surgery enquiries across a hospital network`, template: `%s | ${site.name}` },
  description: "Send one enquiry for breast surgery, rhinoplasty, liposuction, lipoma, piles or fistula surgery at hospitals in the UME Healthcare network.",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${grotesk.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only z-30 bg-white p-3 focus:not-sr-only focus:absolute">Skip to content</a>
        <Motion>
          <Header />
          <ViewTransition default="page">
            <main id="main" className="flex-1">{children}</main>
          </ViewTransition>
          <Footer />
          <ActionBar />
        </Motion>
      </body>
    </html>
  );
}
