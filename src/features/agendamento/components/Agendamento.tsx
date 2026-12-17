"use client";

import { useMemo, useState } from "react";
import { site, whatsappLink } from "@/config/site";
import { useAgora } from "@/hooks/useNavegador";
import { agoraBrasilia } from "@/lib/horario";

const SEMANA = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

type Dia = {
  chave: string;
  dia: number;
  data: number;
  mes: number;
  ano: number;
  abre: number;
  fecha: number;
  hoje: boolean;
};

function proximosDias(quando: Date, qtd = 14): Dia[] {
  const a = agoraBrasilia(quando);
  const base = Date.UTC(a.ano, a.mes - 1, a.data);
  const lista: Dia[] = [];
  for (let i = 0; lista.length < qtd && i < 30; i++) {
    const d = new Date(base + i * 86400000);
    const dia = d.getUTCDay();
    const e = site.expediente[dia];
    if (!e) continue;
    if (i === 0 && a.hora >= e[1] - 1) continue; // hoje já está acabando
    lista.push({
      chave: d.toISOString().slice(0, 10),
      dia,
      data: d.getUTCDate(),
      mes: d.getUTCMonth(),
      ano: d.getUTCFullYear(),
      abre: e[0],
      fecha: e[1],
      hoje: i === 0,
    });
  }
  return lista;
}

function periodos(d: Dia, quando: Date) {
  const a = agoraBrasilia(quando);
  const lista = [{ id: "manha", nome: "Manhã", de: d.abre, ate: Math.min(12, d.fecha) }];
  if (d.fecha > 13) lista.push({ id: "tarde", nome: "Tarde", de: 13, ate: d.fecha });
  return lista.filter((p) => !d.hoje || a.hora < p.ate - 1);
}

export default function Agendamento() {
  const agora = useAgora(60_000);
  const [chave, setChave] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [servico, setServico] = useState("Avaliação da suspensão");
  const [carro, setCarro] = useState("");
  const [nome, setNome] = useState("");

  // Sem escolha (ou se a escolha deixou de valer), fica o primeiro dia e o primeiro período livres.
  const dias = useMemo(() => (agora === null ? [] : proximosDias(new Date(agora))), [agora]);
  const dia = dias.find((d) => d.chave === chave) ?? dias[0];
  const opcoes = useMemo(() => (dia && agora !== null ? periodos(dia, new Date(agora)) : []), [dia, agora]);
  const per = opcoes.find((o) => o.id === periodo) ?? opcoes[0];

  const servicos = ["Avaliação da suspensão", ...site.categorias.flatMap((c) => c.itens.map((i) => i.titulo))];
  const pronto = Boolean(dia && per && nome.trim() && carro.trim());
  const dataTexto = dia ? `${SEMANA[dia.dia]}, ${dia.data} de ${MESES[dia.mes]}` : "";
  const mensagem = [
    `Olá, Bruta! Quero agendar uma avaliação.`,
    `Nome: ${nome}`,
    `Carro: ${carro}`,
    `Serviço: ${servico}`,
    per && `Quando: ${dataTexto}, ${per.nome.toLowerCase()} (${per.de}h às ${per.ate}h)`,
    `Pode confirmar?`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="agendar" className="sec sec--colado">
      <div className="wrap agenda">
        <div className="agenda__intro">
          <h2>Agendar avaliação</h2>
          <p className="muted">
            Escolha o dia e o período. O pedido vai pronto para o WhatsApp da Bruta, que confirma o horário com você.
          </p>
          <ul className="agenda__horarios">
            {site.horarios.map((h) => (
              <li key={h.dias}>
                <span>{h.dias}</span>
                <b>{h.horas}</b>
              </li>
            ))}
          </ul>
        </div>

        <div className="agenda__ficha">
          <div className="agenda__passo">
            <span>1. Dia</span>
            <div className="agenda__dias" role="radiogroup" aria-label="Dia">
              {dias.map((d) => (
                <button
                  key={d.chave}
                  role="radio"
                  aria-checked={dia?.chave === d.chave}
                  className={dia?.chave === d.chave ? "on" : ""}
                  onClick={() => setChave(d.chave)}
                >
                  <small>{d.hoje ? "Hoje" : SEMANA[d.dia]}</small>
                  <b>{d.data}</b>
                  <small>{MESES[d.mes]}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="agenda__passo">
            <span>2. Período</span>
            <div className="seg seg--2 seg--claro" role="radiogroup" aria-label="Período">
              {opcoes.map((o) => (
                <button
                  key={o.id}
                  role="radio"
                  aria-checked={per?.id === o.id}
                  className={per?.id === o.id ? "on" : ""}
                  onClick={() => setPeriodo(o.id)}
                >
                  {o.nome} · {o.de}h–{o.ate}h
                </button>
              ))}
            </div>
          </div>

          <div className="agenda__passo agenda__campos">
            <span>3. Seus dados</span>
            <label>
              Nome
              <input value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" />
            </label>
            <label>
              Carro (modelo e ano)
              <input value={carro} onChange={(e) => setCarro(e.target.value)} placeholder="Ex.: Gol G5 2012" />
            </label>
            <label>
              Serviço
              <select value={servico} onChange={(e) => setServico(e.target.value)}>
                {servicos.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="agenda__rodape">
            <p>
              {dia && per ? (
                <>
                  <b>{dataTexto}</b>, {per.nome.toLowerCase()} ({per.de}h às {per.ate}h)
                </>
              ) : (
                "Escolha dia e período"
              )}
            </p>
            {pronto ? (
              <a className="btn" href={whatsappLink(mensagem)} target="_blank" rel="noopener noreferrer">
                Pedir agendamento no WhatsApp
              </a>
            ) : (
              <span className="btn btn--off" aria-disabled="true">
                Preencha nome e carro
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
