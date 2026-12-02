import { faixa } from "@/content/casa";

/** Letreiro que corre. Decorativo: tudo o que ele diz está em outro lugar da página. */
export function Faixa() {
  const itens = [...faixa, ...faixa];
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-b border-osso/8 py-4 text-[15px] font-bold whitespace-nowrap font-stretch-70% tracking-[0.28em] text-latao uppercase"
    >
      <div className="inline-block animate-corre">
        {itens.map((t, i) => (
          <span
            key={i}
            className="mx-[26px] after:ml-[52px] after:text-brasa after:content-['✦']"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
