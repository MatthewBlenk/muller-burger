import Image from "next/image";
import selo from "@/assets/marca/selo.png";
import { cx } from "@/lib/format";

type Props = {
  /** Identificador único na página (o SVG do anel precisa de um id próprio). */
  id: string;
  className?: string;
  /** Texto que gira em volta do logo. */
  anel?: string;
  tamanho?: number;
};

/**
 * Logo oficial da Müller como selo: o emblema ilustrado no centro e
 * um anel de texto girando devagar em volta.
 */
export function Selo({ id, className, anel = "Assado na parrilla · Jaguariaíva · PR · ", tamanho = 168 }: Props) {
  const texto = anel.repeat(2);
  return (
    <div className={cx("recorte relative grid place-items-center", className)} style={{ width: tamanho, height: tamanho }}>
      <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 size-full animate-gira">
        <defs>
          <path id={`anel-${id}`} d="M100,100 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" />
        </defs>
        <circle cx="100" cy="100" r="97" fill="none" stroke="rgb(201 162 106 / .35)" strokeWidth="1" />
        <text
          className="fill-latao font-sans text-[11.5px] font-semibold tracking-[0.32em] uppercase"
          textLength={540}
        >
          <textPath href={`#anel-${id}`}>{texto}</textPath>
        </text>
      </svg>
      <Image
        src={selo}
        alt="Logo da Müller Burger"
        sizes={`${Math.round(tamanho * 0.62)}px`}
        className="relative w-[62%]"
      />
    </div>
  );
}
