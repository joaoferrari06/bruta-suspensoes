"use client";

import { useState } from "react";
import { site, whatsappLink, temNumeroWhatsapp } from "@/config/site";
import Logo from "@/components/ui/Logo";

type Props = { marcados?: string[]; alternar?: (t: string) => void };

export default function Orcamento(props: Props) {
  const [nome, setNome] = useState("");
  const [carro, setCarro] = useState("");
  const [obs, setObs] = useState("");
  const [proprios, setProprios] = useState<string[]>([]);
  const marcados = props.marcados ?? proprios;
  const [copiado, setCopiado] = useState(false);

  const alternar =
    props.alternar ?? ((t: string) => setProprios((l) => (l.includes(t) ? l.filter((x) => x !== t) : [...l, t])));

  const mensagem = [
    `Olá, Bruta!${nome ? ` Aqui é ${nome}.` : ""}`,
    carro && `Carro: ${carro}`,
    marcados.length ? `Quero orçamento de:\n- ${marcados.join("\n- ")}` : "Quero um orçamento.",
    obs && `Obs.: ${obs}`,
  ]
    .filter(Boolean)
    .join("\n");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensagem);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      setCopiado(false);
    }
  }

  return (
    <section id="orcamento" className="sec" style={{ background: "var(--paper-2)" }}>
      <div className="wrap os">
        <div className="os__intro">
          <h2>Ordem de serviço</h2>
          <p>
            Preencha como se estivesse no balcão. A ficha vira uma mensagem pronta no WhatsApp da Bruta, e a gente
            responde com os próximos passos.
          </p>
        </div>

        <div className="os__ficha">
          <div className="os__cab">
            <Logo largura={140} />
            <span>
              Pedido de orçamento · {marcados.length} {marcados.length === 1 ? "serviço" : "serviços"}
            </span>
          </div>
          <div className="os__corpo">
            <div className="os__dupla">
              <label className="os__campo">
                Nome
                <input value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" />
              </label>
              <label className="os__campo">
                Carro (modelo e ano)
                <input value={carro} onChange={(e) => setCarro(e.target.value)} placeholder="Ex.: Logan 2016" />
              </label>
            </div>
            {site.categorias.map((c) => (
              <div key={c.id} className="os__grupo">
                <span>{c.nome}</span>
                <div className="os__checks">
                  {c.itens.map((i) => (
                    <label key={i.titulo} className="check">
                      <input
                        type="checkbox"
                        checked={marcados.includes(i.titulo)}
                        onChange={() => alternar(i.titulo)}
                      />
                      {i.titulo}
                    </label>
                  ))}
                </div>
              </div>
            ))}
            <label className="os__campo">
              Observações
              <input
                value={obs}
                onChange={(e) => setObs(e.target.value)}
                placeholder="Altura que você quer, barulho, prazo…"
              />
            </label>
          </div>
          <div className="os__rodape">
            <small>Sem compromisso. O valor final sai depois da avaliação.</small>
            <span style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              {!temNumeroWhatsapp() && (
                <button className="btn btn--line btn--sm" onClick={copiar}>
                  {copiado ? "Copiado" : "Copiar texto"}
                </button>
              )}
              <a className="btn btn--sm" href={whatsappLink(mensagem)} target="_blank" rel="noopener noreferrer">
                Enviar pelo WhatsApp
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
