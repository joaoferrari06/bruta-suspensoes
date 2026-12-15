import { site, whatsappLink } from "@/config/site";
import AberturaArte from "@/features/inicio/components/AberturaArte";

export default function Abertura() {
  const d = site.abertura;
  return (
    <>
      <section id="inicio" className="abertura">
        <AberturaArte className="abertura__arte" />
        <div className="abertura__veu" aria-hidden="true" />
        <div className="wrap abertura__conteudo">
          <p className="abertura__local">
            {site.endereco.cidade}, {site.endereco.estado} · Suspensões e mecânica em geral
          </p>
          <h1>
            Suspensão fixa, a ar e rosca <em>em Palhoça.</em>
          </h1>
          <p className="abertura__texto">{d.texto}</p>
          <div className="abertura__acoes">
            <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Chamar no WhatsApp
            </a>
            <a className="seta" href="#simulador">
              Montar meu rebaixado →
            </a>
          </div>
        </div>
      </section>
      <div className="wrap">
        <div className="fatos">
          {site.destaques.map((f) => (
            <div key={f.titulo}>
              <b>{f.titulo}</b>
              <span>{f.texto}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
