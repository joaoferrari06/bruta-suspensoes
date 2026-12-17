import Image from "next/image";
import logo from "@/assets/bruta-logo.png";

/**
 * Logo oficial da Bruta ("BRUTA" cromado com brilho roxo).
 * O arquivo fica em src/assets/bruta-logo.png; o Next gera os tamanhos menores sozinho.
 * Para trocar a logo, substitua esse arquivo (PNG com fundo transparente).
 */
type Props = {
  className?: string;
  titulo?: string;
  /** largura com que a logo aparece, para o Next escolher o arquivo certo */
  largura?: number;
  /** carregar antes do resto (logo visível logo ao abrir a página) */
  prioridade?: boolean;
};

export default function Logo({
  className,
  titulo = "Bruta Suspensões e Mecânica em Geral",
  largura = 220,
  prioridade,
}: Props) {
  return (
    <Image
      src={logo}
      alt={titulo}
      className={`logo ${className ?? ""}`}
      sizes={`${largura}px`}
      style={{ width: largura }}
      preload={prioridade}
    />
  );
}
