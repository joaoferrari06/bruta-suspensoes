/* Ponto único para registrar erros. Hoje vai para o console (aparece nos logs da
   Vercel); para ligar um serviço como o Sentry, basta trocar a implementação aqui. */
export function registrarErro(erro: unknown, contexto?: Record<string, unknown>) {
  console.error("[bruta]", erro, contexto ?? "");
}
