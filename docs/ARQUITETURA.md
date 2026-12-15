# Arquitetura

## Visão geral

Site institucional com páginas estáticas (geradas no build) e algumas ilhas interativas no cliente: simulador,
ordem de serviço, agendamento, busca, galeria. Não há banco de dados nem login na versão pública atual; o painel
`/admin` (Supabase) é a próxima etapa.

```
visitante ──> Vercel (CDN) ──> páginas estáticas do Next.js
                                  │
                                  ├── ilhas "use client" (simulador, agendamento, busca…)
                                  └── WhatsApp (wa.me) para orçamento e agendamento
```

## Organização por funcionalidade

Cada pasta em `src/features/` tem tudo de uma funcionalidade: componentes, dados, cálculo e testes. Isso permite
mudar o simulador sem tocar nos serviços, e vice-versa. As rotas em `src/app/` só compõem as funcionalidades e
definem metadados.

## Simulador

- `data/carros.ts`: medidas reais de cada carro.
- `lib/carroceria.ts`: gera a silhueta (SVG) a partir das medidas.
- `lib/geometria.ts`: escala (1 px ≈ 6,29 mm), caixa de roda e `calcularAcerto()`, que transforma as escolhas do
  cliente (suspensão, altura, pneu, caixa de roda) em posição do carro e leituras (vão livre, pneu dentro do
  para-lama). Função pura, coberta por testes.
- `components/Simulador.tsx`: só estado e desenho.

## Qualidade

| Camada     | Ferramenta              | Onde                          |
| ---------- | ----------------------- | ----------------------------- |
| Formatação | Prettier                | `.prettierrc.json`            |
| Lint       | ESLint 9 + regras Next  | `eslint.config.mjs`           |
| Tipos      | TypeScript estrito      | `tsconfig.json`               |
| Unidade    | Vitest                  | `src/**/*.test.ts`            |
| Navegador  | Playwright              | `e2e/` (desktop e celular)    |
| CI         | GitHub Actions          | `.github/workflows/ci.yml`    |
| Deps       | Dependabot              | `.github/dependabot.yml`      |

## Decisões

Registradas em `docs/decisoes/`.
