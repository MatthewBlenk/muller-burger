import Image from "next/image";
import { SectionHead, Section } from "@/components/ui/SectionHead";
import { burgers, combos, combosInclui, type Burger } from "@/content/menu";
import { formatarPreco } from "@/lib/format";

function CartaoBurger({ burger }: { burger: Burger }) {
  return (
    <article className="group flex flex-col gap-2">
      <figure className="relative m-0 mb-1 aspect-square overflow-hidden rounded bg-black">
        <Image
          src={burger.foto.src}
          alt={burger.foto.alt}
          sizes="(min-width: 1024px) 280px, 50vw"
          placeholder="blur"
          className="size-full object-cover transition-transform duration-600 ease-saida group-hover:scale-105"
        />
        {burger.selo && (
          <span className="absolute top-2.5 left-2.5 rounded-[3px] bg-brasa px-[7px] py-[3px] text-[11px] font-extrabold font-stretch-75% tracking-[0.16em] text-brasa-escura uppercase">
            {burger.selo}
          </span>
        )}
      </figure>
      <div className="flex flex-col items-start gap-0.5 border-b border-osso/16 pb-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2.5">
        <h3 className="text-lg leading-[1.15] sm:text-[21px]">{burger.nome}</h3>
        <span className="font-serif text-base whitespace-nowrap text-brasa tabular-nums sm:text-[19px]">
          {formatarPreco(burger.preco)}
        </span>
      </div>
      <p className="m-0 text-[13.5px] leading-[1.45] text-cinza sm:text-[14.5px]">{burger.descricao}</p>
    </article>
  );
}

export function Burgers() {
  return (
    <Section id="burgers" aria-labelledby="tBurg" className="border-t border-osso/8">
      <div className="wrap">
        <SectionHead id="tBurg" eyebrow="Burgers" titulo="Poucos burgers, todos feitos na brasa.">
          Todos com 180 g de carne assada na parrilla. O brioche é selado na manteiga; o Salada e o
          Triplo vêm no pão francês redondo.
        </SectionHead>

        <div className="grid grid-cols-2 gap-x-3.5 gap-y-[26px] sm:gap-x-[22px] sm:gap-y-[34px] lg:grid-cols-4">
          {burgers.map((b) => (
            <CartaoBurger key={b.slug} burger={b} />
          ))}
        </div>

        <h3 className="mt-14 font-sans text-sm font-extrabold font-stretch-70% tracking-[0.28em] text-latao uppercase">
          Combos · {combosInclui}
        </h3>
        <ul className="mt-3.5 grid list-none gap-[18px] p-0 lg:grid-cols-3">
          {combos.map((c) => (
            <li
              key={c.slug}
              className="flex flex-col gap-1 rounded-md border border-osso/14 px-[18px] py-4"
            >
              <b className="font-serif text-[19px] font-medium">{c.nome}</b>
              <span className="text-sm text-cinza">{c.descricao}</span>
              <span className="font-serif text-lg text-brasa">{formatarPreco(c.preco)}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
