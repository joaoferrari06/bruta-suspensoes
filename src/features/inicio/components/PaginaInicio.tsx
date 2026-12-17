import Abertura from "@/features/inicio/components/Abertura";
import {
  Atendimento,
  ComoTrabalhamos,
  DestaqueProdutos,
  OficinaEComunidade,
  ProjetosRecentes,
  ResumoServicos,
} from "@/features/inicio/components/Secoes";

/** Página inicial: um resumo direto de cada área do site, cada bloco leva à página completa. */
export default function PaginaInicio() {
  return (
    <>
      <Abertura />
      <ResumoServicos />
      <ComoTrabalhamos />
      <DestaqueProdutos />
      <ProjetosRecentes />
      <OficinaEComunidade />
      <Atendimento />
    </>
  );
}
