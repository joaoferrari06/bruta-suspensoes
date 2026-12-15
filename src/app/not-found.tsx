import Link from "next/link";
import BotaoWhatsApp from "@/components/layout/BotaoWhatsApp";
import Cabecalho from "@/components/layout/Cabecalho";
import Rodape from "@/components/layout/Rodape";

export default function NaoEncontrada() {
  return (
    <>
      <Cabecalho />
      <main id="conteudo" className="sec">
        <div className="wrap estado">
          <p className="estado__codigo">404</p>
          <h1>Essa página não existe</h1>
          <p className="muted">O endereço pode ter mudado. Volte para o início ou fale com a gente.</p>
          <Link className="btn" href="/">
            Ir para o início
          </Link>
        </div>
      </main>
      <Rodape />
      <BotaoWhatsApp />
    </>
  );
}
