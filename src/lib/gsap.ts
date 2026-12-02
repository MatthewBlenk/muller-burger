"use client";

/**
 * GSAP registrado uma vez para o app inteiro. Importe sempre daqui,
 * nunca de "gsap" direto, para garantir que os plugins estão ativos.
 */
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

gsap.defaults({ ease: "expo.out", duration: 1.1 });

/** Media queries usadas com gsap.matchMedia(): movimento só para quem não pediu menos. */
export const MQ = {
  movimento: "(prefers-reduced-motion: no-preference)",
  desktop: "(prefers-reduced-motion: no-preference) and (min-width: 1024px)",
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
