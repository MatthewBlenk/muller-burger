import { Contador } from "@/components/motion/Contador";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead, Section } from "@/components/ui/SectionHead";
import { metodo } from "@/content/casa";

export function Metodo() {
  return (
    <Section id="parrilla" aria-labelledby="tParr" className="overflow-hidden bg-noite">
      <div aria-hidden="true" className="grelha absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -bottom-1/3 left-1/2 h-[80%] w-[120%] -translate-x-1/2 bg-[radial-gradient(50%_50%_at_50%_100%,rgb(255_107_44/0.22),transparent_70%)]"
      />
      <div className="wrap relative">
        <SectionHead
          id="tParr"
          eyebrow="O método"
          titulo={<>Três coisas que a gente <span className="destaque text-brasa">não negocia.</span></>}
        />
        <Reveal emSequencia className="grid gap-12 md:grid-cols-3 md:gap-8">
          {metodo.map((p, i) => {
            const numero = Number(p.destaque);
            return (
              <article key={p.titulo} className="relative flex flex-col gap-4 border-t border-osso/15 pt-8">
                <span className="text-[11px] font-semibold tracking-[0.24em] text-cinza uppercase">
                  {String(i + 1).padStart(2, "0")} — {p.titulo}
                </span>
                <div className="flex items-baseline gap-2 text-brasa">
                  {Number.isNaN(numero) ? (
                    <span className="destaque text-[clamp(88px,10vw,140px)] leading-[0.8]">{p.destaque}</span>
                  ) : (
                    <Contador valor={numero} className="display text-[clamp(110px,13vw,190px)] font-black" />
                  )}
                  {p.unidade && <span className="display text-[40px] font-bold text-cinza">{p.unidade}</span>}
                </div>
                <p className="m-0 max-w-[38ch] text-[16.5px] leading-relaxed text-osso-suave">{p.texto}</p>
              </article>
            );
          })}
        </Reveal>
      </div>
    </Section>
  );
}
