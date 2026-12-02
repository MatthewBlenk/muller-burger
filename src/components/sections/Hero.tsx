import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { burgerPorSlug, heroiSlug, totalMolhosDaCasa } from "@/content/menu";
import { site } from "@/content/site";

export function Hero() {
  const heroi = burgerPorSlug(heroiSlug);
  const selos = [
    { valor: "180 g", rotulo: "em cada burger" },
    { valor: String(totalMolhosDaCasa), rotulo: "molhos da casa" },
    { valor: site.horario.diasCurto, rotulo: site.horario.horas },
  ];

  return (
    <header
      id="topo"
      className="relative overflow-hidden border-b border-osso/8 before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(55%_60%_at_72%_50%,rgb(255_107_44/0.16),transparent_70%)]"
    >
      <div className="wrap relative grid items-center gap-0 pt-[18px] pb-14 md:grid-cols-2 md:gap-[30px] md:pt-14">
        <div>
          <div className="eyebrow">
            {site.endereco.cidade} · {site.endereco.uf} · {site.slogan}
          </div>
          <h1 className="mt-0 text-[clamp(44px,6.2vw,86px)] leading-[0.98] font-normal [font-variation-settings:'opsz'_144]">
            Fogo, 180 gramas e brioche <em className="text-brasa">na manteiga.</em>
          </h1>
          <p className="mt-[22px] mb-[30px] max-w-[34ch] text-[17px] leading-[1.55] text-osso-suave md:text-[19px]">
            Cada burger da Müller vai pra brasa da parrilla antes de chegar no pão. Molhos feitos na
            casa, do barbecue ao ketchup de goiaba na cachaça.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href={site.pedidoUrl} externo>
              Pedir agora
            </Button>
            <Button href="#burgers" variante="linha">
              Ver cardápio
            </Button>
          </div>
          <dl className="mt-[38px] flex flex-wrap gap-[26px]">
            {selos.map((s) => (
              <div key={s.rotulo} className="flex flex-col-reverse">
                <dt className="mt-1.5 text-xs font-semibold font-stretch-80% tracking-[0.16em] text-cinza uppercase">
                  {s.rotulo}
                </dt>
                <dd className="m-0 font-serif text-[30px] leading-none font-medium">{s.valor}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="funde order-first mx-auto -mb-2.5 aspect-square w-full max-w-[440px] md:order-none md:mb-0 md:max-w-[600px] md:justify-self-center">
          <Image
            src={heroi.foto.src}
            alt={heroi.foto.alt}
            sizes="(min-width: 768px) 600px, 440px"
            loading="eager"
            fetchPriority="high"
            placeholder="blur"
            className="size-full animate-surge object-cover"
          />
        </figure>
      </div>
    </header>
  );
}
