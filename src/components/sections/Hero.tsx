"use client";

import Image from "next/image";
import { useRef } from "react";
import { Brasas } from "@/components/motion/Brasas";
import { Button } from "@/components/ui/Button";
import { Selo } from "@/components/ui/Selo";
import { StatusLoja } from "@/components/ui/StatusLoja";
import { burgerPorSlug, heroiSlug, totalMolhosDaCasa } from "@/content/menu";
import { site } from "@/content/site";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";

export function Hero() {
  const heroi = burgerPorSlug(heroiSlug);
  const raiz = useRef<HTMLElement>(null);
  const selos = [
    { valor: "180 g", rotulo: "em cada burger" },
    { valor: String(totalMolhosDaCasa), rotulo: "molhos da casa" },
    { valor: site.horario.diasCurto, rotulo: site.horario.horas },
  ];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.movimento, () => {
        const q = gsap.utils.selector(raiz);
        const split = SplitText.create(q("[data-titulo]"), { type: "lines", mask: "lines" });

        // entrada
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(q("[data-halo]"), { scale: 0.4, autoAlpha: 0, duration: 2.2 }, 0)
          .from(q("[data-burger]"), { scale: 1.18, yPercent: 8, autoAlpha: 0, filter: "blur(18px)", duration: 1.8 }, 0.1)
          .from(split.lines, { yPercent: 115, duration: 1.3, stagger: 0.1 }, 0.25)
          .from(q("[data-entra]"), { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.7)
          .from(q("[data-selo]"), { scale: 0.6, rotate: -60, autoAlpha: 0, duration: 1.6 }, 0.9);

        // saída com a rolagem: o burger sobe devagar e gira um pouco, o texto se afasta
        const st = { trigger: raiz.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(q("[data-burger]"), { yPercent: -18, rotate: -6, scale: 1.06, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-halo]"), { yPercent: -10, scale: 1.25, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-texto]"), { yPercent: 14, autoAlpha: 0.15, ease: "none", scrollTrigger: st });

        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: raiz },
  );

  return (
    <header
      ref={raiz}
      id="topo"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-carvao pt-[calc(72px+env(safe-area-inset-top))]"
    >
      {/* luz e textura de fundo */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="pintas absolute inset-0 opacity-[0.035] [mask-image:radial-gradient(70%_60%_at_70%_45%,#000,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(60%_100%_at_60%_100%,rgb(255_107_44/0.14),transparent_70%)]" />
        <Brasas className="absolute inset-0 size-full" />
      </div>

      <div className="wrap relative grid flex-1 items-center gap-6 pb-10 lg:grid-cols-[1.1fr_0.9fr] lg:pb-16">
        <div data-texto className="relative z-10 order-2 lg:order-1">
          <div data-entra className="mb-6">
            <StatusLoja />
          </div>
          <h1
            data-titulo
            className="display text-[clamp(60px,7.4vw,124px)]"
          >
            Fogo, 180 gramas{" "}
            <br />e brioche <span className="destaque whitespace-nowrap text-brasa">na manteiga.</span>
          </h1>
          <p data-entra className="mt-7 max-w-[40ch] text-[17px] leading-relaxed text-osso-suave lg:text-lg">
            Cada burger da Müller vai pra brasa da parrilla antes de chegar no pão. Molhos feitos na
            casa, do barbecue ao ketchup de goiaba na cachaça.
          </p>
          <div data-entra className="mt-8 flex flex-wrap gap-3">
            <Button href={site.pedidoUrl} externo>
              Pedir agora
            </Button>
            <Button href="#burgers" variante="linha">
              Ver cardápio
            </Button>
          </div>
          <dl data-entra className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-osso/10 pt-6">
            {selos.map((s) => (
              <div key={s.rotulo} className="flex flex-col-reverse">
                <dt className="mt-2 text-[11px] font-semibold tracking-[0.2em] text-cinza uppercase">{s.rotulo}</dt>
                <dd className="display m-0 text-[40px] leading-none font-bold normal-case">{s.valor}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative order-1 mx-auto w-full max-w-[min(560px,88vw)] lg:order-2 lg:max-w-[600px]">
          <div data-halo className="halo absolute -inset-[18%] animate-respira" aria-hidden="true" />
          <figure data-burger className="funde recorte relative m-0 aspect-square">
            <Image
              src={heroi.foto.src}
              alt={heroi.foto.alt}
              sizes="(min-width: 1024px) 600px, 88vw"
              loading="eager"
              fetchPriority="high"
              className="size-full object-cover"
            />
          </figure>
          <div data-selo className="recorte absolute -bottom-4 -left-2 hidden sm:block lg:-left-10">
            <Selo id="hero" tamanho={150} />
          </div>
        </div>
      </div>

      <a
        href="#casa"
        data-entra
        className="wrap relative z-10 mb-6 hidden items-center gap-3 text-[11px] font-semibold tracking-[0.24em] text-cinza uppercase no-underline lg:flex"
      >
        <span className="relative h-10 w-px overflow-hidden bg-osso/15 after:absolute after:inset-x-0 after:top-0 after:h-1/2 after:animate-desce after:bg-brasa" />
        Role pra ver o fogo
      </a>
    </header>
  );
}
