import PaginaEventos from "@/features/eventos/components/PaginaEventos";
import { metadadosDaPagina } from "@/lib/seo";

export const metadata = metadadosDaPagina("/eventos");

export default function Page() {
  return <PaginaEventos />;
}
