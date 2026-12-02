"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, MQ, SplitText, useGSAP } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  id?: string;
  className?: string;
  children: ReactNode;
  /** Atraso em segundos. */
  delay?: number;
  /** true: anima ao montar (hero). false: anima quando entra na tela. */
  imediato?: boolean;
};

/**
 * Título que sobe linha por linha de dentro de uma máscara.
 * O texto continua acessível: o SplitText mantém o aria-label com a frase inteira.
 */
export function SplitReveal({ as: Tag = "h2", id, className, children, delay = 0, imediato }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.movimento, () => {
        const el = ref.current;
        if (!el) return;
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.2,
              stagger: 0.09,
              delay,
              scrollTrigger: imediato ? undefined : { trigger: el, start: "top 85%", once: true },
            }),
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
