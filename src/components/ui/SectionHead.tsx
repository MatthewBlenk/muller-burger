import type { ReactNode } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { cx } from "@/lib/format";

type Props = {
  id: string;
  eyebrow: string;
  titulo: ReactNode;
  children?: ReactNode;
  /** Cores para fundo claro (comanda de papel). */
  tom?: "noite" | "papel" | "mata";
  className?: string;
};

/** Rótulo + título display + texto de abertura. O `id` vai no h2 para o aria-labelledby. */
export function SectionHead({ id, eyebrow, titulo, children, tom = "noite", className }: Props) {
  return (
    <div className={cx("mb-12 flex max-w-[760px] flex-col gap-5 md:mb-16", className)}>
      <div className={cx("eyebrow flex items-center gap-3", tom === "papel" && "text-cobre")}>
        <span aria-hidden="true" className={cx("h-px w-8", tom === "papel" ? "bg-cobre" : "bg-latao")} />
        {eyebrow}
      </div>
      <SplitReveal id={id} className="display text-[clamp(48px,7vw,104px)]">
        {titulo}
      </SplitReveal>
      {children && (
        <p
          className={cx(
            "m-0 max-w-[56ch] text-[17px] leading-relaxed md:text-lg",
            tom === "papel" ? "text-tinta-suave" : tom === "mata" ? "text-mata-suave" : "text-osso-suave",
          )}
        >
          {children}
        </p>
      )}
    </div>
  );
}

/** Seção com o espaçamento vertical padrão do site. */
export function Section({ className, children, ...props }: React.ComponentProps<"section">) {
  return (
    <section {...props} className={cx("relative py-24 md:py-36", className)}>
      {children}
    </section>
  );
}
