"use client";

import { useRef, type ComponentProps } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

type Props = ComponentProps<"div"> & {
  /** Deslocamento vertical total, em % da altura do elemento. Negativo sobe. */
  forca?: number;
  /** Deslocamento horizontal total, em %. */
  x?: number;
  /** Giro total, em graus. */
  giro?: number;
};

/** Move o conteúdo mais devagar (ou mais rápido) que a rolagem. */
export function Parallax({ forca = -12, x = 0, giro = 0, children, ...props }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.movimento, () => {
        gsap.fromTo(
          ref.current,
          { yPercent: -forca / 2, xPercent: -x / 2, rotate: -giro / 2 },
          {
            yPercent: forca / 2,
            xPercent: x / 2,
            rotate: giro / 2,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} {...props}>
      {children}
    </div>
  );
}
