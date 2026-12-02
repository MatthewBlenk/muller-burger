/**
 * Cardápio da Müller. Fonte única de nomes, preços, descrições e fotos.
 * Mudou um preço? É só aqui. Na fase 5 isto vira tabela editável pelo dono.
 */
import type { StaticImageData } from "next/image";

import baconJam from "@/assets/fotos/bacon-jam.webp";
import barbecue from "@/assets/fotos/barbecue.webp";
import batataPalito from "@/assets/fotos/batata-palito.webp";
import batataRustica from "@/assets/fotos/batata-rustica.webp";
import batataSmile from "@/assets/fotos/batata-smile.webp";
import chilliFries from "@/assets/fotos/chilli-fries.webp";
import churros from "@/assets/fotos/churros.webp";
import linhaBurgers from "@/assets/fotos/linha-burgers.jpg";
import geleiaAbacaxi from "@/assets/fotos/geleia-abacaxi-pimenta.webp";
import ketchupGoiaba from "@/assets/fotos/ketchup-goiaba.webp";
import mullerBacon from "@/assets/fotos/muller-bacon.webp";
import mullerCatupiry from "@/assets/fotos/muller-catupiry.webp";
import mullerCheeseburger from "@/assets/fotos/muller-cheeseburger.webp";
import mullerKids from "@/assets/fotos/muller-kids.webp";
import mullerParrilla from "@/assets/fotos/muller-parrilla.webp";
import mullerSalada from "@/assets/fotos/muller-salada.webp";
import onionRings from "@/assets/fotos/onion-rings.webp";
import piscininhaCheddar from "@/assets/fotos/piscininha-cheddar.webp";
import triploCheese from "@/assets/fotos/triplo-cheese.webp";

/* ---------- tipos ---------- */

export type Preco =
  | { tipo: "fixo"; valor: number }
  | { tipo: "aPartirDe"; valor: number }
  | { tipo: "faixa"; min: number; max: number };

export type Foto = { src: StaticImageData; alt: string };

export type Burger = {
  slug: string;
  nome: string;
  preco: Preco;
  descricao: string;
  foto: Foto;
  selo?: string;
};

export type Camada = { nome: string; nota: string };

export type Combo = { slug: string; nome: string; descricao: string; preco: Preco };

export type ItemCardapio = {
  slug: string;
  nome: string;
  preco: Preco;
  descricao?: string;
  foto?: StaticImageData;
};

export type SecaoCardapio = { titulo: string; itens: ItemCardapio[] };

/** `foco`: ponto da foto (x% y%) onde está a superfície do molho, para o zoom circular. */
export type Molho = { slug: string; nome: string; foto: Foto; precoTexto: string; foco: string };

/* ---------- helpers ---------- */

const fixo = (valor: number): Preco => ({ tipo: "fixo", valor });
const aPartirDe = (valor: number): Preco => ({ tipo: "aPartirDe", valor });
const faixa = (min: number, max: number): Preco => ({ tipo: "faixa", min, max });

/* ---------- burgers ---------- */

export const burgers = [
  {
    slug: "bacon-jam",
    nome: "Bacon Jam",
    preco: fixo(43),
    descricao: "Gorgonzola, bacon, rúcula, geleia de bacon e maionese da casa.",
    foto: {
      src: baconJam,
      alt: "Bacon Jam: burger de 180 g com gorgonzola, bacon, rúcula e geleia de bacon no brioche",
    },
    selo: "O da casa",
  },
  {
    slug: "muller-catupiry",
    nome: "Müller Catupiry",
    preco: fixo(44),
    descricao: "Bacon, Catupiry® empanado crocante, geleia de pimenta e maionese da casa.",
    foto: { src: mullerCatupiry, alt: "Müller Catupiry" },
  },
  {
    slug: "triplo-cheese",
    nome: "Triplo Cheese",
    preco: fixo(56),
    descricao: "Três burgers de 180 g, queijo prato, cheddar, gorgonzola e bacon. 540 g de carne.",
    foto: {
      src: triploCheese,
      alt: "Triplo Cheese da Müller: três burgers de 180 g com queijo prato, cheddar e bacon no pão francês",
    },
  },
  {
    slug: "muller-parrilla",
    nome: "Müller Parrilla",
    preco: fixo(35),
    descricao:
      "Queijo prato, maionese da casa e brioche tostado na parrilla. Com creme de cheddar pra mergulhar.",
    foto: { src: mullerParrilla, alt: "Müller Parrilla" },
  },
  {
    slug: "muller-salada",
    nome: "Müller Salada",
    preco: fixo(34),
    descricao: "Queijo prato, bacon, alface americana, tomate e maionese no pão francês redondo.",
    foto: { src: mullerSalada, alt: "Müller Salada" },
  },
  {
    slug: "muller-bacon",
    nome: "Müller Bacon",
    preco: fixo(33),
    descricao: "Queijo prato derretido e generosas tiras de bacon.",
    foto: { src: mullerBacon, alt: "Müller Bacon" },
  },
  {
    slug: "muller-cheeseburger",
    nome: "Müller Cheeseburger",
    preco: fixo(26),
    descricao: "Carne, queijo e brioche. Simples do jeito que tem que ser.",
    foto: { src: mullerCheeseburger, alt: "Müller Cheeseburger" },
  },
  {
    slug: "muller-kids",
    nome: "Müller Kids",
    preco: fixo(28),
    descricao: "Burger de 100 g no mini brioche, sorriso de ketchup e batata smile.",
    foto: { src: mullerKids, alt: "Müller Kids com batata smile" },
  },
] as const satisfies readonly Burger[];

export type BurgerSlug = (typeof burgers)[number]["slug"];

export function burgerPorSlug(slug: BurgerSlug): Burger {
  const b = burgers.find((x) => x.slug === slug);
  if (!b) throw new Error(`Burger não encontrado: ${slug}`);
  return b;
}

/** Burger em destaque na seção "O da casa". Camadas listadas do topo para a base. */
export const assinatura: { slug: BurgerSlug; titulo: string; texto: string; camadas: Camada[] } = {
  slug: "bacon-jam",
  titulo: "Bacon Jam",
  texto:
    "Burger de 180 g assado na parrilla com gorgonzola, bacon, rúcula e geleia de bacon. Finalizado com maionese da casa no brioche selado na manteiga. Intenso, levemente agridoce e cheio de personalidade.",
  camadas: [
    { nome: "Brioche selado na manteiga", nota: "pão" },
    { nome: "Geleia de bacon e maionese da casa", nota: "feitas aqui" },
    { nome: "Rúcula e bacon", nota: "frescor e crocância" },
    { nome: "Gorgonzola", nota: "derretendo" },
    { nome: "Burger 180 g", nota: "parrilla" },
  ],
};

/** Os burgers lado a lado (recorte da capa do cardápio digital). */
export const linha: Foto = {
  src: linhaBurgers,
  alt: "Seis burgers da Müller lado a lado sobre fundo preto",
};

/** Burger da foto principal (hero). */
export const heroiSlug: BurgerSlug = "triplo-cheese";

/* ---------- combos ---------- */

export const combosInclui = "burger + batata rústica + Coca-Cola lata";

export const combos: Combo[] = [
  {
    slug: "bacon-onion-barbecue",
    nome: "Bacon Onion Barbecue",
    descricao: "Cheddar, bacon, onion rings e barbecue da casa",
    preco: fixo(66),
  },
  {
    slug: "muller-cheddar",
    nome: "Müller Cheddar",
    descricao: "MUITO creme de cheddar, cebola caramelizada e bacon",
    preco: fixo(64),
  },
  {
    slug: "muller-americano",
    nome: "Müller Americano",
    descricao: "Picles artesanal, cebola suave e molho especial",
    preco: fixo(62),
  },
];

/* ---------- acompanhamentos (cartão de papel) ---------- */

export const acompanhamentos: SecaoCardapio[][] = [
  [
    {
      titulo: "Porções",
      itens: [
        {
          slug: "chilli-fries",
          nome: "Chilli fries",
          preco: fixo(45),
          descricao: "300 g de batata rústica com chilli picante, creme de cheddar e cebolinha.",
          foto: chilliFries,
        },
        {
          slug: "onion-rings",
          nome: "Onion rings",
          preco: aPartirDe(18),
          descricao: "Anéis de cebola empanados e fritos.",
          foto: onionRings,
        },
        {
          slug: "batata-rustica",
          nome: "Batata rústica",
          preco: aPartirDe(16),
          descricao: "Feita na casa. Com piscininha de cheddar e bacon: R$ 40.",
          foto: batataRustica,
        },
        { slug: "batata-palito", nome: "Batata palito", preco: aPartirDe(16), foto: batataPalito },
        { slug: "batata-smile", nome: "Batata smile", preco: aPartirDe(14), foto: batataSmile },
        { slug: "dadinho-tapioca", nome: "Dadinho de tapioca com coalho", preco: aPartirDe(18) },
      ],
    },
  ],
  [
    {
      titulo: "Pra mergulhar",
      itens: [
        {
          slug: "piscininha-cheddar",
          nome: "Piscininha de cheddar",
          preco: fixo(20),
          descricao: "180 ml de creme de cheddar.",
          foto: piscininhaCheddar,
        },
        {
          slug: "maioneses",
          nome: "Maionese da casa, de alho, verde ou de bacon",
          preco: faixa(3, 5),
        },
        { slug: "molho-especial-ranch", nome: "Molho especial ou ranch artesanal", preco: faixa(4, 6) },
      ],
    },
    {
      titulo: "Pra fechar",
      itens: [
        {
          slug: "churros",
          nome: "Churros espanhol",
          preco: fixo(22),
          descricao: "Cinco churros no açúcar e canela com doce de leite artesanal.",
          foto: churros,
        },
      ],
    },
  ],
];

export const precosAtualizadosEm = "novembro de 2026";

/* ---------- molhos ---------- */

export const molhos: Molho[] = [
  {
    slug: "ketchup-goiaba",
    foco: "50% 57%",
    nome: "Ketchup de goiaba na cachaça",
    foto: { src: ketchupGoiaba, alt: "Ketchup de goiaba na cachaça" },
    precoTexto: "R$ 6",
  },
  {
    slug: "geleia-abacaxi-pimenta",
    foco: "50% 57%",
    nome: "Geleia de abacaxi com pimenta",
    foto: { src: geleiaAbacaxi, alt: "Geleia de abacaxi com pimenta" },
    precoTexto: "R$ 7",
  },
  {
    slug: "barbecue",
    foco: "50% 57%",
    nome: "Barbecue da casa",
    foto: { src: barbecue, alt: "Barbecue da casa" },
    precoTexto: "R$ 7",
  },
  {
    slug: "creme-cheddar",
    foco: "50% 64%",
    nome: "Creme de cheddar",
    foto: { src: piscininhaCheddar, alt: "Creme de cheddar" },
    precoTexto: "R$ 6 · piscininha R$ 20",
  },
];

export const totalMolhosDaCasa = 11;
