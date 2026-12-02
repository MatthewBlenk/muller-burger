import type { Menu, MenuItem, Restaurant, WithContext } from "schema-dts";
import { acompanhamentos, burgers, combos, molhos, type Preco } from "@/content/menu";
import { site } from "@/content/site";
import { valorBase } from "@/lib/format";

const DIAS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

function oferta(preco: Preco) {
  return { "@type": "Offer" as const, price: valorBase(preco), priceCurrency: "BRL" };
}

function item(nome: string, preco: Preco, descricao?: string): MenuItem {
  return { "@type": "MenuItem", name: nome, description: descricao, offers: oferta(preco) };
}

function cardapio(): Menu {
  return {
    "@type": "Menu",
    url: `${site.url}/#burgers`,
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Burgers",
        hasMenuItem: burgers.map((b) => item(b.nome, b.preco, b.descricao)),
      },
      {
        "@type": "MenuSection",
        name: "Combos",
        hasMenuItem: combos.map((c) => item(c.nome, c.preco, c.descricao)),
      },
      ...acompanhamentos.flat().map((s) => ({
        "@type": "MenuSection" as const,
        name: s.titulo,
        hasMenuItem: s.itens.map((i) => item(i.nome, i.preco, i.descricao)),
      })),
      {
        "@type": "MenuSection",
        name: "Molhos da casa",
        hasMenuItem: molhos.map((m) => ({ "@type": "MenuItem" as const, name: m.nome })),
      },
    ],
  };
}

/** Dados estruturados da hamburgueria para o Google (resultado local, horário, cardápio). */
export function restauranteJsonLd(): WithContext<Restaurant> {
  const precos = [...burgers, ...combos].map((x) => valorBase(x.preco));
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.nome,
    description: site.descricao,
    url: site.url,
    image: `${site.url}/opengraph-image.jpg`,
    telephone: site.telefone.e164,
    servesCuisine: ["Hambúrguer", "Parrilla"],
    priceRange: `R$ ${Math.min(...precos)}–${Math.max(...precos)}`,
    acceptsReservations: false,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.endereco.rua,
      addressLocality: site.endereco.cidade,
      addressRegion: site.endereco.uf,
      addressCountry: site.endereco.pais,
    },
    openingHoursSpecification: site.expediente.map((e) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: e.dias.map((d) => DIAS[d]),
      opens: e.abre,
      closes: e.fecha,
    })),
    sameAs: [site.instagram.url],
    potentialAction: {
      "@type": "OrderAction",
      target: site.pedidoUrl,
    },
    hasMenu: cardapio(),
  };
}

/** Serializa para <script type="application/ld+json"> sem abrir brecha para XSS. */
export function jsonLdSeguro(dados: object): string {
  return JSON.stringify(dados).replace(/</g, "\\u003c");
}
