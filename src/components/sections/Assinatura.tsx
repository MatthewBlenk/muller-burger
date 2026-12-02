import Image from "next/image";
import { Section } from "@/components/ui/SectionHead";
import { assinatura, burgerPorSlug } from "@/content/menu";
import { formatarPreco } from "@/lib/format";

/** "O da casa": o burger-assinatura com as camadas. Na fase 2 vira a montagem animada. */
export function Assinatura() {
  const burger = burgerPorSlug(assinatura.slug);
  return (
    <Section id="casa" aria-labelledby="tCasa">
      <div className="wrap grid items-center gap-2.5 md:grid-cols-[1.05fr_1fr] md:gap-14">
        <figure className="funde mx-auto aspect-square w-full max-w-[440px] md:max-w-[600px]">
          <Image
            src={burger.foto.src}
            alt={burger.foto.alt}
            sizes="(min-width: 768px) 600px, 440px"
            placeholder="blur"
            className="size-full object-cover"
          />
        </figure>
        <div className="flex flex-col gap-5">
          <div className="eyebrow">O da casa</div>
          <h2 id="tCasa" className="text-[clamp(48px,6vw,84px)] leading-[0.95] font-normal italic">
            {assinatura.titulo}
          </h2>
          <div className="font-serif text-[26px] text-brasa">{formatarPreco(burger.preco)}</div>
          <p className="m-0 max-w-[44ch] text-lg leading-[1.65] text-osso-suave">{assinatura.texto}</p>
          <ul className="mt-1.5 list-none border-t border-osso/14 p-0">
            {assinatura.camadas.map((c) => (
              <li
                key={c.nome}
                className="flex justify-between gap-3 border-b border-osso/14 py-[11px] text-[15px]"
              >
                <span>{c.nome}</span>
                <span className="text-right text-[12.5px] font-semibold font-stretch-80% tracking-[0.08em] text-cinza uppercase">
                  {c.nota}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
