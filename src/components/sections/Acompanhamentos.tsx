import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionHead, Section } from "@/components/ui/SectionHead";
import { acompanhamentos, precosAtualizadosEm, type ItemCardapio } from "@/content/menu";
import { site } from "@/content/site";
import { cx, formatarPreco } from "@/lib/format";

function Item({ item }: { item: ItemCardapio }) {
  return (
    <li
      className={cx(
        "grid items-center gap-x-4 gap-y-0.5 border-b border-dotted border-tinta/35 py-3",
        item.foto ? "grid-cols-[56px_1fr_auto] md:grid-cols-[64px_1fr_auto]" : "grid-cols-[1fr_auto]",
      )}
    >
      {item.foto && (
        <Image
          src={item.foto}
          alt=""
          sizes="64px"
          className="row-span-2 size-14 rounded-full bg-black object-cover md:size-16"
        />
      )}
      <b className="font-serif text-lg leading-[1.2] font-medium md:text-xl">{item.nome}</b>
      <span className="font-serif text-lg whitespace-nowrap tabular-nums">
        {formatarPreco(item.preco, { moeda: false })}
      </span>
      {item.descricao && (
        <small
          className={cx(
            "text-sm leading-[1.4] text-tinta-cinza",
            item.foto ? "col-[2/-1]" : "col-[1/-1]",
          )}
        >
          {item.descricao}
        </small>
      )}
    </li>
  );
}

/** Cartão de papel com porções, molhos avulsos e sobremesa. */
export function Acompanhamentos() {
  return (
    <Section id="cardapio" aria-labelledby="tCard" className="bg-osso text-tinta">
      <div className="wrap">
        <SectionHead id="tCard" eyebrow="Acompanhamentos" titulo="Pra dividir na mesa." tom="papel">
          Batata rústica feita na casa, onion rings e o churros espanhol pra fechar.
        </SectionHead>

        <div className="grid gap-[34px] lg:grid-cols-2 lg:gap-x-[72px] lg:gap-y-5">
          {acompanhamentos.map((coluna, i) => (
            <div key={i} className="flex flex-col gap-[34px]">
              {coluna.map((secao) => (
                <div key={secao.titulo}>
                  <h3 className="mb-1.5 border-b-2 border-tinta pb-3 font-sans text-[15px] font-extrabold font-stretch-70% tracking-[0.28em] uppercase">
                    {secao.titulo}
                  </h3>
                  <ul className="m-0 list-none p-0">
                    {secao.itens.map((item) => (
                      <Item key={item.slug} item={item} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>

        <p className="mt-7 text-[13px] text-tinta-nota">
          Preços em reais, conforme o cardápio digital da Müller em {precosAtualizadosEm}. Confira os
          valores do dia na hora do pedido.
        </p>
        <div className="mt-[30px]">
          <Button href={site.pedidoUrl} externo>
            Ver cardápio completo e pedir
          </Button>
        </div>
      </div>
    </Section>
  );
}
