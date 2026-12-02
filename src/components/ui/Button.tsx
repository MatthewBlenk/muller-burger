import type { ComponentProps } from "react";
import { cx } from "@/lib/format";

type Variante = "fogo" | "linha";
type Tamanho = "md" | "sm";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold uppercase tracking-[0.1em] no-underline transition-[transform,background-color,border-color,box-shadow] duration-300 ease-expo active:scale-[0.97]";

const variantes: Record<Variante, string> = {
  fogo: "bg-brasa text-brasa-escura hover:bg-brasa-quente hover:shadow-[0_10px_40px_-8px_rgb(255_107_44/0.7)]",
  linha: "border border-osso/30 text-osso backdrop-blur-sm hover:border-osso hover:bg-osso/5",
};

const tamanhos: Record<Tamanho, string> = {
  md: "min-h-[54px] px-7 text-[14px]",
  sm: "min-h-[42px] px-[18px] text-[12.5px]",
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
