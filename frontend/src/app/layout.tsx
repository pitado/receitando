import type { Metadata } from "next";
import { Bowlby_One, Fraunces, Inter, Onest } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PwaRegistration } from "@/components/pwa/PwaRegistration";

import "./globals.css";

const inter = Inter({ display: "swap", subsets: ["latin"], variable: "--font-inter" });
const fraunces = Fraunces({ display: "swap", subsets: ["latin"], variable: "--font-fraunces" });
const bowlby = Bowlby_One({ display: "swap", subsets: ["latin"], variable: "--font-home-title", weight: "400" });
const onest = Onest({ display: "swap", subsets: ["latin"], variable: "--font-home-copy" });

export const metadata: Metadata = {
  title: { default: "Receitando", template: "%s | Receitando" },
  description: "Encontre receitas fáceis e deliciosas com os ingredientes que você já tem em casa. Descubra ideias para o dia a dia e aproveite melhor seus alimentos.",
  metadataBase: new URL("https://receitando.miguelpita.com.br"),
  applicationName: "Receitando",
  openGraph: { type: "website", locale: "pt_BR", siteName: "Receitando", title: "Receitando — Receitas para o seu dia a dia", description: "Descubra receitas e aproveite os ingredientes que você já tem em casa.", url: "https://receitando.miguelpita.com.br" },
  robots: { index: true, follow: true },
  other: { "google-adsense-account": "ca-pub-9122880780778148" },
};

interface RootLayoutProps { children: ReactNode; }

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html className={[inter.variable, fraunces.variable, bowlby.variable, onest.variable].join(" ")} lang="pt-BR">
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9122880780778148" crossOrigin="anonymous" />
      </head>
      <body>
        <a className="skip-link" href="#conteudo-principal">Pular para o conteúdo principal</a>
        <div className="app-shell"><Header /><main id="conteudo-principal" tabIndex={-1}>{children}</main><Footer /></div>
        <PwaRegistration />
        <Script data-cf-beacon='{"token":"4ac2ba328abd4b14a0b6a245f2fc12ab"}' src="https://static.cloudflareinsights.com/beacon.min.js" strategy="afterInteractive" type="module" />
      </body>
    </html>
  );
}
