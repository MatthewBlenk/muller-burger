import type { DiaSemana, Expediente } from "@/content/site";

const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"] as const;

export type Status = { aberto: boolean; texto: string };

/** Hora atual em São Paulo como { dia da semana, minutos desde 0h }. */
export function agoraEmSP(d: Date = new Date()): { dia: DiaSemana; min: number } {
  const p = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(d);
  const v = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(v("weekday")) as DiaSemana;
  return { dia, min: Number(v("hour")) * 60 + Number(v("minute")) };
}

const paraMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const hora = (hhmm: string) => {
  const [h, m] = hhmm.split(":");
  return m === "00" ? `${Number(h)}h` : `${Number(h)}h${m}`;
};

/** "Aberto agora · até 23h", "Abre hoje às 18h" ou "Abre quinta às 18h". */
export function statusDaLoja(expediente: readonly Expediente[], agora = agoraEmSP()): Status {
  for (const e of expediente) {
    if (e.dias.includes(agora.dia) && agora.min >= paraMin(e.abre) && agora.min < paraMin(e.fecha)) {
      return { aberto: true, texto: `Aberto agora · até ${hora(e.fecha)}` };
    }
  }
  for (let i = 0; i < 7; i++) {
    const dia = ((agora.dia + i) % 7) as DiaSemana;
    const turnos = expediente
      .filter((e) => e.dias.includes(dia))
      .sort((a, b) => paraMin(a.abre) - paraMin(b.abre));
    const prox = turnos.find((e) => i > 0 || paraMin(e.abre) > agora.min);
    if (prox) {
      const quando = i === 0 ? "hoje" : i === 1 ? "amanhã" : DIAS[dia];
      return { aberto: false, texto: `Fechado · abre ${quando} às ${hora(prox.abre)}` };
    }
  }
  return { aberto: false, texto: "Fechado" };
}
