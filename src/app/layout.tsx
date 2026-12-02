import type { Metadata, Viewport } from "next";
import { Alfa_Slab_One, Archivo, Fraunces } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

/** Só o wordmark usa: carregado sem preload para não competir com a foto do hero. */
const alfaSlab = Alfa_Slab_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-alfa-slab",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.nome} · Hamburgueria na parrilla em ${site.endereco.cidade}`,
    template: `%s · ${site.nome}`,
  },
  description: site.descricao,
  applicationName: site.nome,
  keywords: [
    "hamburgueria",
    "hambúrguer",
    "burger",
    "parrilla",
    site.endereco.cidade,
    `hamburgueria em ${site.endereco.cidade}`,
    "delivery",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.nome,
    title: `${site.nome} · ${site.endereco.cidade}`,
    description:
      "Burger de 180 g assado na parrilla, brioche selado na manteiga e molhos da casa.",
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0909",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${archivo.variable} ${alfaSlab.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
