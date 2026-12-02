import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Geist, Instrument_Serif } from "next/font/google";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/content/site";
import "./globals.css";

/** Títulos: grotesca condensada de letreiro industrial, com eixo de tamanho óptico. */
const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-big-shoulders",
  display: "swap",
  // o next/font não tem métricas de fallback para esta fonte
  adjustFontFallback: false,
});

/** Destaques em itálico ("na manteiga."). */
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

/** Texto corrido e interface. */
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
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
      className={`${bigShoulders.variable} ${instrument.variable} ${geist.variable}`}
    >
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
