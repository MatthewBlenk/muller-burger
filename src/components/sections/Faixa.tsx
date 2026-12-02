"use client";

import { useRef } from "react";
import { faixa } from "@/content/casa";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Letreiro que corre e acelera com a rolagem (inverte ao subir).
 * Decorativo: tudo o que ele diz está em outro lugar da página.
 */
export function Faixa() {
  const raiz = useRef<HTMLDivElement>(null);
  const itens = [...faixa, ...faixa];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.movimento, () => {
        const trilho = raiz.current?.querySelector<HTMLElement>("[data-trilho]");
        if (!trilho) return;
        const loop = gsap.to(trilho, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
        // começa "adiantado" para poder correr ao contrário quando a pessoa sobe a página
        loop.totalTime(loop.duration() * 200);
        let direcao = 1;
        const st = ScrollTrigger.create({
          onUpdate: (self) => {
            if (self.direction !== direcao) direcao = self.direction;
            const v = Math.min(Math.abs(self.getVelocity()) / 260, 6);
            gsap.to(loop, { timeScale: direcao * (1 + v), duration: 0.25, overwrite: true });
            gsap.to(loop, { timeScale: direcao, duration: 1.2, delay: 0.25, overwrite: false });
          },
        });
        return () => st.kill();
      });
      return () => mm.revert();
    },
    { scope: raiz },
  );

  return (
    <div
      ref={raiz}
      aria-hidden="true"
      className="relative overflow-hidden border-y border-osso/8 bg-noite py-5 whitespace-nowrap select-none"
    >
      <div data-trilho className="inline-flex">
        {itens.map((t, i) => (
          <span key={i} className="display flex items-center text-[clamp(28px,4vw,52px)] font-bold text-osso/90">
            {t}
            <span className="destaque mx-8 text-[0.8em] text-brasa">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
