import { useSyncExternalStore } from "react";

// Valores que só existem no navegador (hora atual, endereço da página).
// No servidor e durante a hidratação os hooks devolvem `null`, para o HTML gerado
// no servidor bater com o primeiro desenho no navegador. Logo depois vem o valor real.

const aCadaSegundo = (avisar: () => void) => {
  const t = setInterval(avisar, 1000);
  return () => clearInterval(t);
};

const semMudancas = () => () => {};

/** Hora atual em milissegundos, arredondada para `passo` (ex.: 60_000 muda uma vez por minuto). */
export function useAgora(passo = 1000): number | null {
  return useSyncExternalStore(
    aCadaSegundo,
    () => Math.floor(Date.now() / passo) * passo,
    () => null,
  );
}

/** Valor de um parâmetro do endereço atual (ex.: `?busca=Embreagem`), lido ao abrir a página. */
export function useParametroUrl(nome: string): string | null {
  return useSyncExternalStore(
    semMudancas,
    () => new URLSearchParams(window.location.search).get(nome),
    () => null,
  );
}
