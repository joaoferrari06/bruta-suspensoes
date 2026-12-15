import TopoPagina from "@/components/layout/TopoPagina";
import { Simulador } from "@/features/simulador";

export default function PaginaSimulador() {
  return (
    <>
      <TopoPagina
        compacto
        titulo="Simulador"
        texto="Monte o carro, rebaixe e mande o acerto pronto para o WhatsApp."
      />
      <section id="simulador" className="sec sec--black sec--colado">
        <div className="wrap">
          <Simulador />
        </div>
      </section>
    </>
  );
}
