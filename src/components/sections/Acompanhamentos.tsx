import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { acompanhamentos, precosAtualizadosEm, type ItemCardapio } from "@/content/menu";
import { site } from "@/content/site";
import { cx, formatarPreco } from "@/lib/format";

function Item({ item }: { item: ItemCardapio }) {
  return (
    <li
      className={cx(
        "group grid items-center gap-x-4 gap-y-0.5 border-b border-dashed border-tinta/30 py-4",
        item.foto ? "grid-cols-[60px_1fr_auto] md:grid-cols-[68px_1fr_auto]" : "grid-cols-[1fr_auto]",
      )}
    >
      {item.foto && (
        <Image
          src={item.foto}
          alt=""
          sizes="68px"
          className="row-span-2 size-[60px] rounded-full bg-black object-cover shadow-[0_6px_18px_-6px_rgb(29_24_20/0.6)] transition-transform duration-500 ease-expo group-hover:scale-110 group-hover:rotate-6 md:size-[68px]"
        />
      )}
      <b className="display text-[22px] leading-none font-bold md:text-[26px]">{item.nome}</b>
      <span className="font-serif text-xl whitespace-nowrap italic tabular-nums">
        {formatarPreco(item.preco, { moeda: false })}
      </span>
      {item.descricao && (
        <small className={cx("text-[13.5px] leading-[1.45] text-tinta-cinza", item.foto ? "col-[2/-1]" : "col-[1/-1]")}>
          {item.descricao}
        </small>
      )}
    </li>
  );
}

/** A comanda: papel serrilhado com porções, molhos avulsos e sobremesa. */
export function Acompanhamentos() {
  return (
    <section id="cardapio" aria-labelledby="tCard" className="relative bg-carvao py-10 md:py-16">
      <div className="serrilha relative bg-osso text-tinta">
        {/* fibras do papel */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.5] mix-blend-multiply [background:radial-gradient(120%_80%_at_50%_0%,transparent_60%,rgb(138_90_42/0.12)),url(&quot;data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.04 .9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .55 0 0 0 0 .45 0 0 0 0 .33 0 0 0 .18 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E&quot;)]"
        />
        <div className="wrap relative py-24 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              id="tCard"
              eyebrow="Acompanhamentos"
              titulo={<>Pra dividir <span className="destaque text-cobre">na mesa.</span></>}
              tom="papel"
              className="mb-0!"
            >
              Batata rústica feita na casa, onion rings e o churros espanhol pra fechar.
            </SectionHead>
            <div className="hidden text-right font-mono text-[11px] leading-relaxed tracking-[0.2em] text-tinta-nota uppercase md:block">
              Comanda nº 376
              <br />
              {site.endereco.rua}
            </div>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-x-20">
            {acompanhamentos.map((coluna, i) => (
              <div key={i} className="flex flex-col gap-12">
                {coluna.map((secao) => (
                  <div key={secao.titulo}>
                    <h3 className="display mb-1 flex items-baseline justify-between border-b-2 border-tinta pb-3 text-[15px] font-bold tracking-[0.28em]">
                      {secao.titulo}
                      <span className="font-sans text-[10px] font-medium tracking-[0.2em] text-tinta-nota">R$</span>
                    </h3>
                    <Reveal as="ul" emSequencia y={18} className="m-0 list-none p-0">
                      {secao.itens.map((item) => (
                        <Item key={item.slug} item={item} />
                      ))}
                    </Reveal>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t-2 border-tinta pt-8">
            <p className="m-0 max-w-[60ch] text-[13px] text-tinta-nota">
              Preços em reais, conforme o cardápio digital da Müller em {precosAtualizadosEm}. Confira os
              valores do dia na hora do pedido.
            </p>
            <Button href={site.pedidoUrl} externo>
              Ver cardápio completo e pedir
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
