import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Section } from "@/components/ui/SectionHead";
import { lugares } from "@/content/casa";

/** Jaguariaíva, "rio da onça brava": a origem da marca, com as pintas da onça ao fundo. */
export function Raiz() {
  return (
    <Section aria-labelledby="tRaiz" className="isolate overflow-hidden bg-mata">
      <Parallax forca={-20} aria-hidden="true" className="absolute -inset-y-[20%] inset-x-0 -z-10">
        <div className="pintas size-full opacity-[0.09] [mask-image:linear-gradient(100deg,transparent_10%,#000_55%,#000)]" />
      </Parallax>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_0%_100%,rgb(5_4_4/0.7),transparent)]"
      />
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        <div>
          <div className="eyebrow mb-6 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-latao" />
            Daqui de Jaguariaíva
          </div>
          <SplitReveal as="blockquote" id="tRaiz" className="m-0 font-serif text-[clamp(40px,5.4vw,80px)] leading-[1.02]">
            Diz a tradição que Jaguariaíva quer dizer{" "}
            <em className="text-latao">&ldquo;rio da onça brava&rdquo;</em>.
          </SplitReveal>
          <p className="mt-8 max-w-[52ch] text-[17px] leading-[1.7] text-mata-suave">
            A cidade do cânion, do cerrado mais ao sul do Brasil e da travessia dos tropeiros também
            tem uma parrilla acesa de quinta a domingo.
          </p>
        </div>
        <Reveal as="ol" emSequencia className="m-0 list-none p-0">
          {lugares.map((l, i) => (
            <li key={l.nome} className="grid grid-cols-[40px_1fr] gap-x-2 border-b border-osso/15 py-5">
              <span className="display row-span-2 text-lg font-bold text-latao">{String(i + 1).padStart(2, "0")}</span>
              <b className="display text-[28px] leading-none font-bold">{l.nome}</b>
              <span className="mt-1.5 text-sm text-mata-cinza">{l.nota}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
