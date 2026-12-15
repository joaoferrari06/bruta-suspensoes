import PaginaSobre from "@/features/institucional/components/PaginaSobre";
import { metadadosDaPagina } from "@/lib/seo";

export const metadata = metadadosDaPagina("/sobre");

export default function Page() {
  return <PaginaSobre />;
}
