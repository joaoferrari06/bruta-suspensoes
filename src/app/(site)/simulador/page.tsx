import PaginaSimulador from "@/features/simulador/components/PaginaSimulador";
import { metadadosDaPagina } from "@/lib/seo";

export const metadata = metadadosDaPagina("/simulador");

export default function Page() {
  return <PaginaSimulador />;
}
