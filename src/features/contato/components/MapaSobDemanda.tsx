"use client";

import { useState } from "react";

/**
 * O mapa do Google só carrega quando a pessoa pede. Assim o Google não recebe
 * dados (nem grava cookies) de quem só está olhando a página — e a página fica mais leve.
 */
export default function MapaSobDemanda({ endereco, titulo, link }: { endereco: string; titulo: string; link: string }) {
  const [aberto, setAberto] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(endereco)}&output=embed`;

  if (aberto) {
    return <iframe src={src} title={titulo} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />;
  }
  return (
    <div className="mapa__link">
      <b>Ver no mapa</b>
      <span>{endereco}</span>
      <span className="mapa__acoes">
        <button type="button" className="btn btn--sm" onClick={() => setAberto(true)}>
          Mostrar mapa aqui
        </button>
        <a className="seta" href={link} target="_blank" rel="noopener noreferrer">
          Abrir no Google Maps →
        </a>
      </span>
      <small className="mapa__aviso">
        Ao mostrar o mapa, o Google recebe seu acesso. Veja a política de privacidade.
      </small>
    </div>
  );
}
