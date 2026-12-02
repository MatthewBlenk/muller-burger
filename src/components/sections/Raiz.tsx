import { Section } from "@/components/ui/SectionHead";
import { lugares } from "@/content/casa";

/** Jaguariaíva, "rio da onça brava": a origem da marca. */
export function Raiz() {
  return (
    <Section aria-labelledby="tRaiz" className="bg-mata">
      <div className="wrap grid items-center gap-[30px] md:grid-cols-[1.1fr_0.9fr] md:gap-14">
        <div>
          <div className="eyebrow">Daqui de Jaguariaíva</div>
          <blockquote
            id="tRaiz"
            className="m-0 font-serif text-[clamp(30px,3.8vw,50px)] leading-[1.12] font-normal italic"
          >
            Diz a tradição que Jaguariaíva quer dizer{" "}
            <span className="text-latao">&ldquo;rio da onça brava&rdquo;</span>.
          </blockquote>
          <p className="mt-[22px] max-w-[52ch] text-[17px] leading-[1.65] text-mata-suave">
            A cidade do cânion, do cerrado mais ao sul do Brasil e da travessia dos tropeiros também
            tem uma parrilla acesa de quinta a domingo.
          </p>
        </div>
        <ul className="m-0 list-none p-0">
          {lugares.map((l) => (
            <li key={l.nome} className="flex justify-between gap-4 border-b border-osso/18 py-4">
              <b className="font-serif text-[21px] font-medium">{l.nome}</b>
              <span className="text-right text-sm text-mata-cinza">{l.nota}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
