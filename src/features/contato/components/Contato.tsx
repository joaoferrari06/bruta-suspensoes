import { site, enderecoCompleto, whatsappLink } from "@/config/site";
import AbertoAgora from "@/components/ui/AbertoAgora";
import MapaSobDemanda from "./MapaSobDemanda";

export default function Contato() {
  const c = site.contato;
  const e = site.endereco;

  return (
    <section id="contato" className="sec sec--black">
      <div className="wrap contato">
        <div>
          <p className="muted" style={{ marginBottom: "1rem" }}>
            Onde fica
          </p>
          <p className="contato__endereco">
            {e.rua}
            <br />
            {e.bairro}, {e.cidade}
          </p>
          <dl className="contato__lista">
            <div>
              <dt>Endereço</dt>
              <dd>{enderecoCompleto()}</dd>
            </div>
            <div>
              <dt>Horário</dt>
              <dd>
                <AbertoAgora className="aberto--bloco" />
                {site.horarios.length
                  ? site.horarios.map((h) => `${h.dias}: ${h.horas}`).join(" · ")
                  : "Combine pelo WhatsApp antes de vir."}
              </dd>
            </div>
            {c.telefoneExibicao && (
              <div>
                <dt>Telefone</dt>
                <dd>{c.telefoneExibicao}</dd>
              </div>
            )}
            <div>
              <dt>Instagram</dt>
              <dd>
                {c.instagram.map((u, i) => (
                  <span key={u}>
                    {i > 0 && " · "}
                    <a href={`https://instagram.com/${u}`} target="_blank" rel="noopener noreferrer">
                      @{u}
                    </a>
                  </span>
                ))}
              </dd>
            </div>
          </dl>
          <div className="contato__acoes">
            <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Chamar no WhatsApp
            </a>
            <a className="btn btn--line" href={c.mapsLink} target="_blank" rel="noopener noreferrer">
              Como chegar
            </a>
          </div>
        </div>
        <div className="mapa">
          <MapaSobDemanda endereco={enderecoCompleto()} titulo={`Mapa - ${site.nome}`} link={c.mapsLink} />
        </div>
      </div>
    </section>
  );
}
