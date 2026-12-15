import TopoPagina from "@/components/layout/TopoPagina";
import Eventos from "@/features/eventos/components/Eventos";

export default function PaginaEventos() {
  return (
    <>
      <TopoPagina
        titulo="Eventos"
        texto="A Bruta também junta a cena: encontros de rebaixados, churrasco na oficina e ação para quem precisa."
      />
      <Eventos semCabecalho />
    </>
  );
}
