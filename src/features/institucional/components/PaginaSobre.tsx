import Link from "next/link";
import TopoPagina from "@/components/layout/TopoPagina";
import Texto from "@/components/ui/Texto";
import Faq from "@/features/institucional/components/Faq";
import { site } from "@/config/site";

export default function PaginaSobre() {
  const s = site.sobre;
  return (
    <>
      <TopoPagina titulo="Sobre a Bruta" texto="Fábrica de Sonhos: oficina de suspensão e mecânica em Palhoça, feita por quem vive o rebaixado." />

      <section className="sec sec--colado">
        <div className="wrap sobre">
          <div className="sobre__texto">
            {s.historia.map((p) => (
              <p key={p}>
                <Texto>{p}</Texto>
              </p>
            ))}
            <div className="sobre__acoes">
              <Link className="btn" href="/contato#agendar">
                Agendar avaliação
              </Link>
              <Link className="seta" href="/projetos">
                Ver projetos →
              </Link>
            </div>
          </div>
          <figure className="sobre__foto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.fachada.src} alt={site.fachada.legenda} loading="lazy" />
            <figcaption>{site.fachada.legenda}</figcaption>
          </figure>
        </div>
        <div className="wrap">
          <div className="fatos sobre__numeros">
            {s.numeros.map((n) => (
              <div key={n.rotulo}>
                <b>
                  <Texto>{n.valor}</Texto>
                </b>
                <span>{n.rotulo}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="garantia" className="sec sec--alt">
        <div className="wrap garantia">
          <div>
            <h2>Garantia e peças</h2>
            <ul className="garantia__lista">
              {s.garantia.map((g) => (
                <li key={g}>
                  <Texto>{g}</Texto>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="garantia__rotulo">Marcas que a Bruta trabalha</p>
            <ul className="marcas">
              {s.marcas.map((m) => (
                <li key={m}>
                  <Texto>{m}</Texto>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Faq />
    </>
  );
}
