"use client";

import { useRef, type ComponentProps, type ElementType } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

type Props = ComponentProps<"div"> & {
  as?: ElementType;
  /** Anima os filhos diretos em sequência, em vez do bloco inteiro. */
  emSequencia?: boolean;
  y?: number;
};

/** Bloco (ou seus filhos) que aparece subindo quando entra na tela. */
export function Reveal({ as: Tag = "div", emSequencia, y = 40, children, ...props }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.movimento, () => {
        const el = ref.current;
        if (!el) return;
        const alvos = emSequencia ? Array.from(el.children) : el;
        gsap.from(alvos, {
          y,
          autoAlpha: 0,
          duration: 1.2,
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} {...props}>
      {children}
    </Tag>
  );
}
