import type { ReactNode } from "react";
import { cx } from "@/lib/format";

type Props = {
  id: string;
  eyebrow: string;
  titulo: ReactNode;
  children?: ReactNode;
  /** Cores para fundo claro (cartão de papel). */
  tom?: "noite" | "papel";
};

/** Rótulo + título + texto de abertura de uma seção. O `id` vai no h2 para o aria-labelledby. */
export function SectionHead({ id, eyebrow, titulo, children, tom = "noite" }: Props) {
  return (
    <div className="mb-[34px] flex max-w-[660px] flex-col gap-3.5 md:mb-[54px]">
      <div className={cx("eyebrow", tom === "papel" && "text-cobre")}>{eyebrow}</div>
      <h2 id={id} className="text-[clamp(36px,4.6vw,60px)] leading-[1.02]">
        {titulo}
      </h2>
      {children && (
        <p
          className={cx(
            "m-0 text-lg leading-relaxed",
            tom === "papel" ? "text-tinta-suave" : "text-osso-suave",
          )}
        >
          {children}
        </p>
      )}
    </div>
  );
}

/** Seção com o espaçamento vertical padrão do site. */
export function Section({
  className,
  children,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section {...props} className={cx("py-[72px] md:py-[110px]", className)}>
      {children}
    </section>
  );
}
