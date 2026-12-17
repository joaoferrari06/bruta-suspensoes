"use client";

import { useState } from "react";
import { whatsappLink } from "@/config/site";
import Logo from "@/components/ui/Logo";

type Props = { lista: string[]; alternar: (nome: string) => void };

/** Junta os produtos escolhidos numa mensagem pronta para o WhatsApp da oficina. */
export default function Consulta({ lista, alternar }: Props) {
  const [carro, setCarro] = useState("");
  const [instalar, setInstalar] = useState(true);
  const [obs, setObs] = useState("");

  const mensagem = [
    "Olá, Bruta!",
    carro && `Carro: ${carro}`,
    lista.length ? `Quero preço de:\n- ${lista.join("\n- ")}` : "Quero saber preço de peças.",
    instalar ? "Com instalação na oficina." : "Só as peças, sem instalação.",
    obs && `Obs.: ${obs}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section id="consulta" className="sec" style={{ background: "var(--paper-2)" }}>
      <div className="wrap os">
        <div className="os__intro">
          <h2>Consulta de preço</h2>
          <p>
            Preço de peça muda com o carro e com a marca. Diga o modelo e a gente responde no WhatsApp com as opções e o
            valor já com a instalação.
          </p>
        </div>

        <div className="os__ficha">
          <div className="os__cab">
            <Logo largura={140} />
            <span>
              Consulta · {lista.length} {lista.length === 1 ? "produto" : "produtos"}
            </span>
          </div>
          <div className="os__corpo">
            <label className="os__campo">
              Carro (modelo e ano)
              <input value={carro} onChange={(e) => setCarro(e.target.value)} placeholder="Ex.: Gol G5 2012" />
            </label>
            <div className="os__grupo">
              <span>Produtos</span>
              {lista.length === 0 ? (
                <p className="muted" style={{ margin: 0 }}>
                  Toque em “Consultar +” nos produtos acima.
                </p>
              ) : (
                <div className="os__checks">
                  {lista.map((n) => (
                    <label key={n} className="check">
                      <input type="checkbox" checked onChange={() => alternar(n)} />
                      {n}
                    </label>
                  ))}
                </div>
              )}
            </div>
            <label className="check">
              <input type="checkbox" checked={instalar} onChange={(e) => setInstalar(e.target.checked)} />
              Quero com instalação na Bruta
            </label>
            <label className="os__campo">
              Observações
              <input
                value={obs}
                onChange={(e) => setObs(e.target.value)}
                placeholder="Altura que você quer, marca preferida…"
              />
            </label>
          </div>
          <div className="os__rodape">
            <small>Sem compromisso. O valor final depende do carro.</small>
            <a className="btn btn--sm" href={whatsappLink(mensagem)} target="_blank" rel="noopener noreferrer">
              Enviar pelo WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
