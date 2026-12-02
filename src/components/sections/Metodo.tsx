import { SectionHead, Section } from "@/components/ui/SectionHead";
import { metodo } from "@/content/casa";
import { cx } from "@/lib/format";

export function Metodo() {
  return (
    <Section id="parrilla" aria-labelledby="tParr">
      <div className="wrap">
        <SectionHead id="tParr" eyebrow="O método" titulo="Três coisas que a gente não negocia." />
        <div className="grid gap-[34px] md:grid-cols-3 md:gap-7">
          {metodo.map((p) => (
            <article key={p.titulo} className="flex flex-col gap-3 border-t border-osso/20 pt-[26px]">
              <div className={cx("font-serif text-[64px] leading-none font-normal text-brasa", p.italico && "italic")}>
                {p.destaque}
                {p.unidade && <small className="ml-1 text-[22px] text-cinza">{p.unidade}</small>}
              </div>
              <h3 className="text-[28px]">{p.titulo}</h3>
              <p className="m-0 text-[16.5px] leading-relaxed text-osso-suave">{p.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
