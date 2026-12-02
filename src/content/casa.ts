/** Textos institucionais da home que não são cardápio. */
import { site } from "./site";

export const faixa = [
  "Burger 180 g",
  "Assado na parrilla",
  "Brioche selado na manteiga",
  "Ketchup de goiaba na cachaça",
  `${site.horario.dias} · ${site.horario.horas}`,
  site.endereco.rua,
];

export type Principio = { destaque: string; unidade?: string; italico?: boolean; titulo: string; texto: string };

export const metodo: Principio[] = [
  {
    destaque: "180",
    unidade: "g",
    titulo: "A carne",
    texto: "Todo burger tem 180 gramas. O Triplo tem três deles. O Kids tem 100 g no mini brioche.",
  },
  {
    destaque: "brasa",
    italico: true,
    titulo: "O fogo",
    texto:
      "O burger é assado na parrilla, com marca de grelha e gosto de brasa. No Müller Parrilla até o pão vai pro fogo.",
  },
  {
    destaque: "11",
    titulo: "Os molhos",
    texto:
      "Maionese verde, de alho, de bacon, ranch, barbecue, geleia de abacaxi com pimenta e o ketchup de goiaba na cachaça. Tudo feito na casa.",
  },
];

export const lugares = [
  { nome: "Cânion do Jaguariaíva", nota: "paredões de até 80 m" },
  { nome: "Parque do Cerrado", nota: "trilha e cachoeira" },
  { nome: "Rota dos Tropeiros", nota: "do Rio Grande a Sorocaba" },
  { nome: site.endereco.rua, nota: "a parrilla da Müller" },
];
