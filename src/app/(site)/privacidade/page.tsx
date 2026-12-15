import PaginaPrivacidade from "@/features/institucional/components/PaginaPrivacidade";
import { metadadosDaPagina } from "@/lib/seo";

export const metadata = metadadosDaPagina("/privacidade");

export default function Page() {
  return <PaginaPrivacidade />;
}
