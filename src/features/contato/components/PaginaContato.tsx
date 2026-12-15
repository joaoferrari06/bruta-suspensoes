import TopoPagina from "@/components/layout/TopoPagina";
import Contato from "@/features/contato/components/Contato";
import Agendamento from "@/features/agendamento/components/Agendamento";

export default function PaginaContato() {
  return (
    <>
      <TopoPagina titulo="Contato" texto="Agende a avaliação, chame no WhatsApp ou venha até a Bruta, em Palhoça." />
      <Agendamento />
      <Contato />
    </>
  );
}
