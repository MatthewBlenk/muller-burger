import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Selo } from "@/components/ui/Selo";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { site } from "@/content/site";

const jogos = ["Torre da Onça Brava", "Chapa da Parrilla", "Motoboy Müller", "Palavra do Dia", "Raspadinha da Onça"];

/** Convite para o Clube da Onça: jogos na mesa, placar da noite e Brasas. */
export function ClubeChamada() {
  return (
    <section aria-labelledby="tClube" className="relative isolate overflow-hidden bg-carvao py-24 md:py-32">
      <div aria-hidden="true" className="pintas absolute inset-0 -z-10 opacity-[0.05] [mask-image:radial-gradient(60%_70%_at_75%_50%,#000,transparent)]" />
      <div className="wrap">
        <div className="grid items-center gap-12 overflow-hidden rounded-2xl border border-osso/10 bg-[linear-gradient(135deg,rgb(255_107_44/0.12),transparent_55%)] p-8 md:p-14 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="eyebrow mb-5 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-latao" />
              Clube da Onça
            </div>
            <SplitReveal id="tClube" className="display text-[clamp(44px,6vw,88px)]">
              Jogue na mesa. <span className="destaque text-brasa">Ganhe Brasas.</span>
            </SplitReveal>
            <p className="mt-6 max-w-[50ch] text-[17px] leading-relaxed text-osso-suave">
              Escaneie o QR da mesa, dispute o placar da noite com a casa toda e junte Brasas no seu
              Cartão do Clube.
            </p>
            <Reveal as="ul" emSequencia y={12} className="mt-8 flex list-none flex-wrap gap-2 p-0">
              {jogos.map((j) => (
                <li key={j} className="rounded-full border border-osso/12 px-3.5 py-1.5 text-[13px] text-osso-suave">
                  {j}
                </li>
              ))}
            </Reveal>
            <div className="mt-10">
              <Button href={site.clubeUrl}>Entrar no Clube</Button>
            </div>
          </div>
          <div className="mx-auto">
            <Selo id="clube" tamanho={260} anel="Clube da Onça · Placar da noite · " />
          </div>
        </div>
      </div>
    </section>
  );
}
