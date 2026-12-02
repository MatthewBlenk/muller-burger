import Image from "next/image";
import { SectionHead, Section } from "@/components/ui/SectionHead";
import { molhos } from "@/content/menu";

export function Molhos() {
  return (
    <Section aria-labelledby="tMolhos">
      <div className="wrap">
        <SectionHead id="tMolhos" eyebrow="Molhos da casa" titulo="Tudo feito aqui, no pote." />
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {molhos.map((m) => (
            <figure key={m.slug} className="m-0">
              <Image
                src={m.foto.src}
                alt={m.foto.alt}
                sizes="(min-width: 1024px) 280px, 50vw"
                placeholder="blur"
                className="aspect-square w-full rounded object-cover"
              />
              <figcaption className="px-0.5 pt-3 font-serif text-base leading-[1.2] md:text-lg">
                {m.nome}
                <span className="mt-1 block font-sans text-[13px] text-latao">{m.precoTexto}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
