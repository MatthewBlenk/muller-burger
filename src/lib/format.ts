import type { Preco } from "@/content/menu";

/** Junta classes ignorando vazios. */
export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Formata um preço do cardápio.
 * `moeda: true` → "R$ 43"; `moeda: false` → "43" (cartão de acompanhamentos, que já diz "em reais").
 */
export function formatarPreco(preco: Preco, { moeda = true }: { moeda?: boolean } = {}): string {
  const r = (n: number) => (moeda ? `R$ ${n}` : `${n}`);
  switch (preco.tipo) {
    case "fixo":
      return r(preco.valor);
    case "aPartirDe":
      return `a partir de ${preco.valor}`;
    case "faixa":
      return `${preco.min} a ${preco.max}`;
  }
}

/** Menor valor de um preço, para o JSON-LD e para a faixa de preço. */
export function valorBase(preco: Preco): number {
  return preco.tipo === "faixa" ? preco.min : preco.valor;
}
