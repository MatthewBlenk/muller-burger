import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead, Section } from "@/components/ui/SectionHead";
import { molhos } from "@/content/menu";

/**
 * Cada molho num círculo, bem de perto. As fotos originais têm o salão e um
 * neon ao fundo; o zoom mira a superfície do molho (`foco`) e deixa o resto de fora.
 */
export function Molhos() {
  return (
    <Section id="molhos" aria-labelledby="tMolhos" className="overflow-hidden bg-carvao">
      <div className="wrap">
        <SectionHead
          id="tMolhos"
          eyebrow="Molhos da casa"
          titulo={<>Tudo feito aqui, <span className="destaque text-brasa">no pote.</span></>}
        />
        <Reveal emSequencia className="grid grid-cols-2 gap-x-6 gap-y-14 lg:grid-cols-4">
          {molhos.map((m, i) => (
            <figure key={m.slug} className={`group m-0 text-center ${i % 2 ? "lg:mt-16" : ""}`}>
              <div className="relative mx-auto aspect-square w-full max-w-[260px]">
                <div aria-hidden="true" className="halo absolute -inset-[12%] opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="relative size-full overflow-hidden rounded-full shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9),inset_0_0_0_1px_rgb(239_230_214/0.08)]">
                  <Image
                    src={m.foto.src}
                    alt={m.foto.alt}
                    sizes="(min-width: 1024px) 260px, 45vw"
                    placeholder="blur"
                    style={{ transformOrigin: m.foco }}
                    className="size-full scale-[2.6] object-cover transition-transform duration-[1.2s] ease-expo group-hover:scale-[2.8] group-hover:rotate-12"
                  />
                  <div aria-hidden="true" className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(255_255_255/0.14),transparent_45%),radial-gradient(circle,transparent_55%,rgb(0_0_0/0.55))]" />
                </div>
              </div>
              <figcaption className="mt-6">
                <span className="destaque block text-[24px] leading-tight md:text-[28px]">{m.nome}</span>
                <span className="mt-2 block text-[12px] font-semibold tracking-[0.2em] text-latao uppercase">
                  {m.precoTexto}
                </span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
