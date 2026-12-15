"use client";

import { useEffect, useState } from "react";
import { site, whatsappLink, type Evento } from "@/config/site";

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

function dataBloco(e: Evento) {
  const iso = e.data.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return { grande: iso[3], pequeno: `${MESES[Number(iso[2]) - 1]} ${iso[1]}` };
  const br = e.dataExibicao.match(/(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?/);
  if (br) return { grande: br[1].padStart(2, "0"), pequeno: `${MESES[Number(br[2]) - 1]}${br[3] ? ` ${br[3]}` : ""}` };
  if (e.ano) return { grande: e.ano, pequeno: "" };
  return { grande: "—", pequeno: "" };
}

function Contagem({ data }: { data: string }) {
  const [agora, setAgora] = useState<number | null>(null);
  useEffect(() => {
    setAgora(Date.now());
    const t = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (agora === null) return null;
  const s = Math.max(0, Math.floor((new Date(`${data}:00-03:00`).getTime() - agora) / 1000));
  const partes = [
    [Math.floor(s / 86400), "dias"],
    [Math.floor((s % 86400) / 3600), "horas"],
    [Math.floor((s % 3600) / 60), "min"],
  ] as const;
  return (
    <div className="contagem" aria-label="Contagem regressiva">
      {partes.map(([v, l]) => (
        <div key={l}>
          <b>{String(v).padStart(2, "0")}</b>
          <small>{l}</small>
        </div>
      ))}
    </div>
  );
}

export default function Eventos({ semCabecalho = false }: { semCabecalho?: boolean }) {
  const [agora, setAgora] = useState<number | null>(null);
  useEffect(() => setAgora(Date.now()), []);
  const futuro = (e: Evento) =>
    e.data ? agora !== null && new Date(`${e.data}:00-03:00`).getTime() > agora : !e.passado;

  const proximos = site.eventos.filter(futuro);
  const passados = site.eventos.filter((e) => !futuro(e));

  return (
    <section id="eventos" className={`sec ${semCabecalho ? "sec--colado" : "sec--alt"}`}>
      <div className="wrap">
        {!semCabecalho && (
        <header className="sec__head">
          <h2>Encontros e eventos</h2>
          <p className="muted">A Bruta também junta a cena: encontros de rebaixados, churrasco na oficina e ação para quem precisa.</p>
        </header>
        )}

        {proximos.length === 0 && (
          <div className="agenda__aviso">
            <b>Próximo encontro em preparação.</b>
            <a className="seta" href={`https://instagram.com/${site.contato.instagram[0]}`} target="_blank" rel="noopener noreferrer">
              A data sai primeiro no Instagram →
            </a>
          </div>
        )}

        {[...proximos, ...passados].map((e) => {
          const vem = proximos.includes(e);
          const d = dataBloco(e);
          return (
            <article key={e.nome} className="evento">
              <div className="evento__data">
                <b>{d.grande}</b>
                <span>{d.pequeno}</span>
              </div>
              <div className="evento__corpo">
                <span className={`evento__status ${vem ? "evento__status--futuro" : ""}`}>{vem ? "Vem aí" : "Realizado"}</span>
                <h3>{e.nome}</h3>
                <p>{e.descricao}</p>
                <p className="evento__meta">
                  {[e.dataExibicao, e.local, e.parceiros && `com ${e.parceiros}`].filter(Boolean).join(" · ")}
                </p>
                {vem && e.data && <Contagem data={e.data} />}
                {vem && (
                  <a
                    className="btn btn--sm"
                    style={{ justifySelf: "start" }}
                    href={whatsappLink(`Olá, Bruta! Quero participar do evento "${e.nome}".`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Quero ir
                  </a>
                )}
              </div>
              {e.foto && (
                <div className="evento__capa">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.foto} alt={`Cartaz: ${e.nome}`} loading="lazy" />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
