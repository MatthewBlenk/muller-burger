import type { ComponentProps } from "react";
import { cx } from "@/lib/format";

type Variante = "fogo" | "linha";
type Tamanho = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-extrabold font-stretch-90% uppercase tracking-[0.04em] no-underline transition-[transform,background-color,border-color] duration-200 active:scale-[0.97]";

const variantes: Record<Variante, string> = {
  fogo: "bg-brasa text-brasa-escura hover:bg-brasa-quente",
  linha: "border-[1.5px] border-osso/40 text-osso hover:border-osso",
};

const tamanhos: Record<Tamanho, string> = {
  md: "min-h-[52px] px-[26px] text-base",
  sm: "min-h-[42px] px-[18px] text-sm",
};

type Props = ComponentProps<"a"> & {
  variante?: Variante;
  tamanho?: Tamanho;
  /** Abre em nova aba com rel seguro (pedido online, mapa, Instagram). */
  externo?: boolean;
};

/**
 * Botão-link. É sempre <a>: todo CTA do site leva a algum lugar
 * (pedido, cardápio, Clube). Para ações na página, crie um <button> à parte.
 */
export function Button({ variante = "fogo", tamanho = "md", externo, className, ...props }: Props) {
  return (
    <a
      {...(externo ? { target: "_blank", rel: "noopener" } : {})}
      {...props}
      className={cx(base, variantes[variante], tamanhos[tamanho], className)}
    />
  );
}
