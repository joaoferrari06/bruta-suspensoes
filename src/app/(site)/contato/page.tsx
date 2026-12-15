import PaginaContato from "@/features/contato/components/PaginaContato";
import { metadadosDaPagina } from "@/lib/seo";

export const metadata = metadadosDaPagina("/contato");

export default function Page() {
  return <PaginaContato />;
}
