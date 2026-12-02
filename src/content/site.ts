/** Dados da loja. Fonte única para o site, o SEO (JSON-LD) e, depois, o Clube. */

/** Dia da semana como no JS: 0 = domingo … 6 = sábado. */
export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type Expediente = {
  dias: DiaSemana[];
  abre: `${number}:${number}`;
  fecha: `${number}:${number}`;
};

/** URL pública do site, usada no SEO. Em produção, defina NEXT_PUBLIC_SITE_URL. */
function urlDoSite(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

const whatsDigitos = "5543999233562";

const expediente: readonly Expediente[] = [{ dias: [4, 5, 6, 0], abre: "18:00", fecha: "23:00" }];

export const site = {
  nome: "Müller Burger",
  url: urlDoSite(),
  descricao:
    "Burger de 180 g assado na parrilla, brioche selado na manteiga e molhos da casa. Rua Armando Ribas, 376 · Jaguariaíva. Quinta a domingo, 18h às 23h.",
  slogan: "Burger na parrilla",

  endereco: {
    rua: "Rua Armando Ribas, 376",
    cidade: "Jaguariaíva",
    uf: "PR",
    pais: "BR",
  },
  mapaUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Armando+Ribas+376+Jaguaria%C3%ADva+PR",

  telefone: {
    exibicao: "(43) 99923-3562",
    e164: `+${whatsDigitos}`,
  },
  whatsappUrl: `https://wa.me/${whatsDigitos}`,
  instagram: {
    usuario: "@mullerburger.jgva",
    url: "https://www.instagram.com/mullerburger.jgva/",
  },
  pedidoUrl: "https://mullerburger.menudino.com",
  clubeUrl: "/clube/index.html",

  expediente,
  horario: {
    dias: "Quinta a domingo",
    diasCurto: "Qui–Dom",
    horas: "18h às 23h",
  },
} as const;

export type Site = typeof site;
