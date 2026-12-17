# Bruta Suspensões — site

Site da **Bruta Suspensões** (Palhoça/SC): suspensão fixa, a ar e rosca, mecânica em geral e solda especial.
Next.js 16 (App Router, Turbopack) + React 19 + TypeScript estrito.

## Começando

```bash
nvm use            # Node 22 (ver .nvmrc)
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

## Scripts

| Comando              | O que faz                                                  |
| -------------------- | ---------------------------------------------------------- |
| `npm run dev`        | Servidor de desenvolvimento                                 |
| `npm run build`      | Build de produção                                           |
| `npm run lint`       | ESLint (regras do Next + TypeScript), zero avisos permitidos |
| `npm run typecheck`  | Checagem de tipos                                           |
| `npm test`           | Testes unitários (Vitest)                                   |
| `npm run test:e2e`   | Testes no navegador (Playwright, desktop e celular)         |
| `npm run format`     | Formata o código (Prettier)                                 |
| `npm run verificar`  | Tudo acima antes de abrir um PR                             |

## Estrutura

```
src/
  app/                      rotas (App Router)
    (site)/                 páginas públicas + layout com cabeçalho/rodapé
    layout.tsx              html, fontes, dados estruturados, métricas
    sitemap.ts, robots.ts, not-found.tsx
  features/                 cada funcionalidade isolada
    simulador/              components/ · data/ (carros, opções) · lib/ (geometria, carroceria) · testes
    servicos/  agendamento/  projetos/  eventos/  contato/  busca/  inicio/  institucional/
  components/
    layout/                 cabeçalho, rodapé, topo de página, botão do WhatsApp
    ui/                     peças visuais reutilizáveis (logo, texto, aberto agora)
  config/                   dados da empresa (site.ts) e páginas (rotas.ts)
  hooks/                    hooks de React compartilhados (hora atual, parâmetros da URL)
  lib/                      utilitários puros (horário, SEO, monitoramento)
e2e/                        testes Playwright
docs/                       arquitetura e decisões técnicas
```

Regras:

- Uma funcionalidade só importa de outra pelo `index.ts` dela (ex.: `@/features/simulador`).
- Cálculo fica em `lib/` sem React, com teste ao lado (`*.test.ts`).
- Textos e dados da empresa ficam em `src/config/site.ts`. Trechos `[[entre colchetes]]` aparecem no site marcados como "a confirmar".

Mais detalhes em [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

## Simulador

Os carros ficam em `src/features/simulador/data/carros.ts` (comprimento, entre-eixos, altura, vão livre e pneu de série
de cada um). A silhueta é gerada dessas medidas em `lib/carroceria.ts`. Para incluir um carro, adicione uma linha com os
dados da ficha técnica — os testes conferem a escala automaticamente.

## Fluxo de trabalho

1. Crie um branch a partir de `main`.
2. Abra um PR: o GitHub Actions roda formatação, lint, tipos, testes, build e testes no navegador.
3. A Vercel publica uma prévia do PR com link próprio.
4. Ao juntar no `main`, a Vercel publica em produção.

## Segurança e privacidade

- Cabeçalhos de segurança (CSP, HSTS, X-Frame-Options…) em `next.config.ts`.
- Métricas de acesso sem cookies (Vercel Analytics / Speed Insights).
- Mapa do Google só carrega quando o visitante pede.
- Política de privacidade em `/privacidade` (LGPD).
