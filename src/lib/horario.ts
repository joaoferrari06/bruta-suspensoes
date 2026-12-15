import { site } from "@/config/site";

const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];

/** Data/hora atual no horário de Brasília (independe do fuso do visitante). */
export function agoraBrasilia(base = new Date()) {
  const p = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Sao_Paulo",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(base);
  const v = (t: string) => p.find((x) => x.type === t)?.value ?? "";
  const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(v("weekday"));
  return {
    dia,
    hora: Number(v("hour")) + Number(v("minute")) / 60,
    ano: Number(v("year")),
    mes: Number(v("month")),
    data: Number(v("day")),
  };
}

const hh = (h: number) => `${Math.floor(h)}h${h % 1 ? String(Math.round((h % 1) * 60)).padStart(2, "0") : ""}`;

export function situacao(base = new Date()) {
  const a = agoraBrasilia(base);
  const hoje = site.expediente[a.dia];
  if (hoje && a.hora >= hoje[0] && a.hora < hoje[1]) {
    return { aberto: true, texto: `Aberto agora · fecha às ${hh(hoje[1])}` };
  }
  if (hoje && a.hora < hoje[0]) return { aberto: false, texto: `Fechado · abre hoje às ${hh(hoje[0])}` };
  for (let i = 1; i <= 7; i++) {
    const d = (a.dia + i) % 7;
    const e = site.expediente[d];
    if (e) return { aberto: false, texto: `Fechado · abre ${i === 1 ? "amanhã" : DIAS[d]} às ${hh(e[0])}` };
  }
  return { aberto: false, texto: "Fechado" };
}
