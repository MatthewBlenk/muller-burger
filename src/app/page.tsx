import { Acompanhamentos } from "@/components/sections/Acompanhamentos";
import { Assinatura } from "@/components/sections/Assinatura";
import { BarraPedido } from "@/components/sections/BarraPedido";
import { Burgers } from "@/components/sections/Burgers";
import { ClubeChamada } from "@/components/sections/ClubeChamada";
import { Faixa } from "@/components/sections/Faixa";
import { Hero } from "@/components/sections/Hero";
import { Metodo } from "@/components/sections/Metodo";
import { Molhos } from "@/components/sections/Molhos";
import { Nav } from "@/components/sections/Nav";
import { Raiz } from "@/components/sections/Raiz";
import { Rodape, Visite } from "@/components/sections/Visite";
import { jsonLdSeguro, restauranteJsonLd } from "@/lib/jsonld";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdSeguro(restauranteJsonLd()) }}
      />
      <Nav />
      <Hero />
      <Faixa />
      <main>
        <Assinatura />
        <Burgers />
        <Acompanhamentos />
        <Molhos />
        <Metodo />
        <Raiz />
        <ClubeChamada />
        <Visite />
      </main>
      <Rodape />
      <BarraPedido />
    </>
  );
}
