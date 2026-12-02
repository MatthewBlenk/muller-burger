import type { ReactNode } from "react";
import { SectionHead, Section } from "@/components/ui/SectionHead";
import { site } from "@/content/site";

function Info({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="eyebrow">{rotulo}</span>
      {children}
    </div>
  );
}

const destaque = "font-serif text-[26px] leading-[1.2] font-medium";
const link =
  "self-start border-b border-osso/30 py-2 no-underline transition-colors hover:border-osso";

export function Visite() {
  return (
    <Section id="visite" aria-labelledby="tVis">
      <div className="wrap">
        <SectionHead id="tVis" eyebrow="Visite" titulo="A parrilla acende às 18h." />
        <address className="grid gap-7 not-italic md:grid-cols-3">
          <Info rotulo="Endereço">
            <b className={destaque}>
              {site.endereco.rua}
              <br />
              {site.endereco.cidade} · {site.endereco.uf}
            </b>
            <a href={site.mapaUrl} target="_blank" rel="noopener" className={link}>
              Abrir no mapa
            </a>
          </Info>
          <Info rotulo="Horário">
            <b className={destaque}>
              {site.horario.dias}
              <br />
              {site.horario.horas}
            </b>
            <span className="text-[15px] text-cinza">Delivery pelo cardápio digital.</span>
          </Info>
          <Info rotulo="Contato">
            <a href={`tel:${site.telefone.e164}`} className={`${destaque} no-underline`}>
              {site.telefone.exibicao}
            </a>
            <a href={site.whatsappUrl} target="_blank" rel="noopener" className={link}>
              Chamar no WhatsApp
            </a>
            <a href={site.instagram.url} target="_blank" rel="noopener" className={link}>
              {site.instagram.usuario}
            </a>
          </Info>
        </address>
      </div>
    </Section>
  );
}

export function Rodape() {
  return (
    <footer className="border-t border-osso/8 pt-[26px] pb-[calc(26px+env(safe-area-inset-bottom))] text-[13px] text-cinza">
      <div className="wrap flex flex-wrap items-center justify-between gap-4">
        <span>
          © {site.nome} · {site.endereco.cidade}, {site.endereco.uf}
        </span>
        <span>
          <a href={site.clubeUrl} className="inline-block px-1 py-2.5">
            Jogos
          </a>{" "}
          ·{" "}
          <a href={site.pedidoUrl} target="_blank" rel="noopener" className="inline-block px-1 py-2.5">
            Pedir online
          </a>
        </span>
      </div>
    </footer>
  );
}
