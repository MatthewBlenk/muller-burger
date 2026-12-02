import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Selo } from "@/components/ui/Selo";
import { SectionHead, Section } from "@/components/ui/SectionHead";
import { StatusLoja } from "@/components/ui/StatusLoja";
import { site } from "@/content/site";

function Info({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border-t border-osso/12 pt-6">
      <span className="eyebrow">{rotulo}</span>
      {children}
    </div>
  );
}

const destaque = "display text-[34px] leading-[0.95] font-bold md:text-[40px]";
const link =
  "group/l inline-flex items-center gap-2 self-start py-2 text-[15px] text-osso-suave no-underline transition-colors hover:text-osso";
const seta = (
  <span aria-hidden="true" className="transition-transform duration-300 group-hover/l:translate-x-1">
    →
  </span>
);

export function Visite() {
  return (
    <Section id="visite" aria-labelledby="tVis" className="bg-noite">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            id="tVis"
            eyebrow="Visite"
            titulo={<>A parrilla acende <span className="destaque text-brasa">às 18h.</span></>}
            className="mb-0!"
          />
          <StatusLoja />
        </div>
        <Reveal as="address" emSequencia className="mt-14 grid gap-10 not-italic md:grid-cols-3 md:gap-8">
          <Info rotulo="Endereço">
            <b className={destaque}>
              {site.endereco.rua}
              <br />
              {site.endereco.cidade} · {site.endereco.uf}
            </b>
            <a href={site.mapaUrl} target="_blank" rel="noopener" className={link}>
              Abrir no mapa {seta}
            </a>
          </Info>
          <Info rotulo="Horário">
            <b className={destaque}>
              {site.horario.dias}
              <br />
              {site.horario.horas}
            </b>
            <span className="py-2 text-[15px] text-cinza">Delivery pelo cardápio digital.</span>
          </Info>
          <Info rotulo="Contato">
            <a href={`tel:${site.telefone.e164}`} className={`${destaque} no-underline`}>
              {site.telefone.exibicao}
            </a>
            <a href={site.whatsappUrl} target="_blank" rel="noopener" className={link}>
              Chamar no WhatsApp {seta}
            </a>
            <a href={site.instagram.url} target="_blank" rel="noopener" className={link}>
              {site.instagram.usuario} {seta}
            </a>
          </Info>
        </Reveal>
      </div>
    </Section>
  );
}

export function Rodape() {
  return (
    <footer className="relative overflow-hidden border-t border-osso/8 bg-carvao pt-20 pb-[calc(96px+env(safe-area-inset-bottom))] lg:pb-[calc(28px+env(safe-area-inset-bottom))]">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-10">
          <Selo id="rodape" tamanho={140} />
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-osso-suave">
            <a href="#burgers" className="py-2 no-underline hover:text-osso">Cardápio</a>
            <a href={site.pedidoUrl} target="_blank" rel="noopener" className="py-2 no-underline hover:text-osso">Pedir online</a>
            <a href={site.clubeUrl} className="py-2 no-underline hover:text-osso">Clube da Onça</a>
            <a href={site.instagram.url} target="_blank" rel="noopener" className="py-2 no-underline hover:text-osso">Instagram</a>
            <a href={site.whatsappUrl} target="_blank" rel="noopener" className="py-2 no-underline hover:text-osso">WhatsApp</a>
          </nav>
        </div>
        <div aria-hidden="true" className="display contorno mt-14 text-center text-[clamp(96px,24vw,360px)] leading-[0.78] font-black select-none">
          Müller
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-4 text-[12px] text-cinza">
          <span>
            © {site.nome} · {site.endereco.rua} · {site.endereco.cidade}, {site.endereco.uf}
          </span>
          <span>{site.horario.dias} · {site.horario.horas}</span>
        </div>
      </div>
    </footer>
  );
}
