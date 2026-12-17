import Image from "next/image";
import { site, whatsappLink } from "@/config/site";
import Logo from "@/components/ui/Logo";

export default function Abertura() {
  const d = site.abertura;
  return (
    <>
      <section id="inicio" className="abertura">
        <div className="abertura__arte">
          <Image src={d.foto} alt={d.fotoAlt} fill preload sizes="100vw" className="abertura__foto" />
        </div>
        <div className="abertura__veu" aria-hidden="true" />
        <div className="wrap abertura__conteudo">
          <Logo largura={420} prioridade className="abertura__logo" />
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
            <a className="seta" href="/servicos">
              Ver os serviços →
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
