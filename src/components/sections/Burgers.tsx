import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead, Section } from "@/components/ui/SectionHead";
import { burgers, combos, combosInclui, linha, type Burger } from "@/content/menu";
import { site } from "@/content/site";
import { formatarPreco } from "@/lib/format";

function CartaoBurger({ burger }: { burger: Burger }) {
  return (
    <article className="group relative flex flex-col">
      <a
        href={site.pedidoUrl}
        target="_blank"
        rel="noopener"
        aria-label={`Pedir ${burger.nome}, ${formatarPreco(burger.preco)}`}
        className="absolute inset-0 z-10 rounded-lg"
      />
      <figure className="relative m-0 aspect-square overflow-hidden rounded-lg bg-black">
        {/* brasa que acende no hover */}
        <div
          aria-hidden="true"
          className="halo absolute inset-[8%] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        />
        <Image
          src={burger.foto.src}
          alt={burger.foto.alt}
          sizes="(min-width: 1024px) 290px, 46vw"
          placeholder="blur"
          className="recorte relative size-full object-cover transition-transform duration-[900ms] ease-expo group-hover:scale-[1.07] group-hover:-rotate-2"
        />
        {burger.selo && (
          <span className="absolute top-3 left-3 rounded-full bg-brasa px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-brasa-escura uppercase">
            {burger.selo}
          </span>
        )}
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 grid size-10 translate-y-2 place-items-center rounded-full bg-osso text-tinta opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100"
        >
          ↗
        </span>
      </figure>
      <div className="mt-4 flex items-baseline justify-between gap-3 border-b border-osso/12 pb-3">
        <h3 className="display text-[26px] font-bold sm:text-[30px]">{burger.nome}</h3>
        <span className="display text-[22px] font-semibold whitespace-nowrap text-brasa tabular-nums sm:text-[26px]">
          {formatarPreco(burger.preco)}
        </span>
      </div>
      <p className="mt-3 text-[14px] leading-[1.5] text-cinza">{burger.descricao}</p>
    </article>
  );
}

export function Burgers() {
  return (
    <Section id="burgers" aria-labelledby="tBurg" className="overflow-hidden bg-carvao">
      <div className="wrap">
        <SectionHead id="tBurg" eyebrow="Burgers" titulo={<>Poucos burgers. Todos na <span className="destaque text-brasa">brasa.</span></>}>
          Todos com 180 g de carne assada na parrilla. O brioche é selado na manteiga; o Salada e o
          Triplo vêm no pão francês redondo.
        </SectionHead>
      </div>

      {/* a linha inteira, atravessando a tela devagar */}
      <div className="relative mb-16 md:mb-24">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 h-[140%] -translate-y-1/2 bg-[radial-gradient(50%_50%_at_50%_60%,rgb(255_107_44/0.18),transparent_70%)]"
        />
        <Parallax forca={0} x={-14} className="recorte relative mx-auto w-[min(1100px,140vw)] -translate-x-[6%] md:translate-x-0">
          <Image src={linha.src} alt={linha.alt} sizes="(min-width: 768px) 1100px, 140vw" placeholder="blur" className="w-full" />
        </Parallax>
      </div>

      <div className="wrap">
        <Reveal emSequencia className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {burgers.map((b) => (
            <CartaoBurger key={b.slug} burger={b} />
          ))}
        </Reveal>

        <div className="mt-24">
          <div className="eyebrow mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
            <span aria-hidden="true" className="h-px w-8 bg-latao" />
            Combos <span className="text-cinza normal-case tracking-normal">· {combosInclui}</span>
          </div>
          <Reveal as="ul" emSequencia className="grid list-none gap-4 p-0 lg:grid-cols-3">
            {combos.map((c, i) => (
              <li
                key={c.slug}
                className="group relative flex items-end justify-between gap-6 overflow-hidden rounded-lg border border-osso/10 bg-noite-2 p-6 transition-colors duration-500 hover:border-brasa/40"
              >
                <span
                  aria-hidden="true"
                  className="display pointer-events-none absolute -top-3 right-4 text-[96px] font-black text-osso/[0.04]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative">
                  <h3 className="display text-[30px] font-bold">{c.nome}</h3>
                  <p className="mt-1.5 text-sm text-cinza">{c.descricao}</p>
                </div>
                <span className="display relative text-[32px] font-bold whitespace-nowrap text-brasa">
                  {formatarPreco(c.preco)}
                </span>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
