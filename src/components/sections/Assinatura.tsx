"use client";

import Image from "next/image";
import { useRef } from "react";
import { assinatura, burgerPorSlug } from "@/content/menu";
import { formatarPreco } from "@/lib/format";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";

/**
 * "O da casa": o Bacon Jam contado camada por camada.
 * No desktop a seção fica presa na tela enquanto cada camada acende;
 * no celular as camadas aparecem uma a uma ao rolar.
 */
export function Assinatura() {
  const burger = burgerPorSlug(assinatura.slug);
  const raiz = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(raiz);

      mm.add(MQ.movimento, () => {
        const split = SplitText.create(q("[data-titulo]"), { type: "lines,chars", mask: "lines" });
        gsap.from(split.chars, {
          yPercent: 110,
          stagger: 0.035,
          duration: 1.2,
          scrollTrigger: { trigger: raiz.current, start: "top 70%", once: true },
        });
        return () => split.revert();
      });

      mm.add(MQ.desktop, () => {
        const camadas = q("[data-camada]");
        gsap.set(camadas, { opacity: 0.22 });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: q("[data-palco]")[0],
            start: "top top",
            end: () => `+=${window.innerHeight * 1.6}`,
            pin: true,
            scrub: 0.6,
          },
        });
        tl.fromTo(q("[data-foto]"), { scale: 0.9, rotate: 4 }, { scale: 1.08, rotate: -3, ease: "none", duration: camadas.length }, 0);
        tl.fromTo(q("[data-halo]"), { scale: 0.7, opacity: 0.5 }, { scale: 1.15, opacity: 1, ease: "none", duration: camadas.length }, 0);
        camadas.forEach((c, i) => {
          tl.to(c, { opacity: 1, duration: 0.4 }, i * 0.9);
          tl.fromTo(c.querySelector("[data-barra]"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "none" }, i * 0.9);
        });
      });

      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 1023px)", () => {
        gsap.from(q("[data-camada]"), {
          x: -24,
          autoAlpha: 0,
          stagger: 0.1,
          scrollTrigger: { trigger: q("[data-lista]")[0], start: "top 85%", once: true },
        });
      });

      return () => mm.revert();
    },
    { scope: raiz },
  );

  return (
    <section ref={raiz} id="casa" aria-labelledby="tCasa" className="relative bg-noite">
      <div data-palco className="relative isolate flex min-h-[100svh] items-center overflow-hidden py-24">
        <div aria-hidden="true" className="grelha absolute inset-0 -z-10 opacity-60" />
        <div className="wrap grid w-full items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-[520px]">
            <div data-halo className="halo absolute -inset-[20%]" aria-hidden="true" />
            <figure data-foto className="funde recorte relative m-0 aspect-square">
              <Image
                src={burger.foto.src}
                alt={burger.foto.alt}
                sizes="(min-width: 1024px) 520px, 90vw"
                className="size-full object-cover"
              />
            </figure>
          </div>

          <div>
            <div className="eyebrow mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-latao" aria-hidden="true" />O da casa
            </div>
            <h2 id="tCasa" data-titulo className="destaque text-[clamp(64px,9vw,148px)] leading-[0.9]">
              {assinatura.titulo}
            </h2>
            <div className="mt-4 flex items-baseline gap-4">
              <span className="display text-[44px] font-bold text-brasa">{formatarPreco(burger.preco)}</span>
              <span className="text-sm text-cinza">180 g · brioche · parrilla</span>
            </div>
            <p className="mt-6 max-w-[46ch] text-[17px] leading-[1.7] text-osso-suave">{assinatura.texto}</p>

            <ol data-lista className="mt-8 list-none border-t border-osso/12 p-0">
              {assinatura.camadas.map((c, i) => (
                <li
                  key={c.nome}
                  data-camada
                  className="relative grid grid-cols-[44px_1fr_auto] items-baseline gap-3 border-b border-osso/12 py-3.5"
                >
                  <span className="display text-lg font-bold text-latao tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] font-medium">{c.nome}</span>
                  <span className="text-right text-[11px] font-semibold tracking-[0.18em] text-cinza uppercase">
                    {c.nota}
                  </span>
                  <span
                    data-barra
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-brasa motion-reduce:scale-x-100"
                  />
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
