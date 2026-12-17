# Arquitetura

## Visão geral

Site institucional com páginas estáticas (geradas no build) e algumas ilhas interativas no cliente: ordem de
serviço, consulta de produtos, agendamento, busca, galeria. Não há banco de dados nem login na versão pública atual; o painel
`/admin` (Supabase) é a próxima etapa.

```
visitante ──> Vercel (CDN) ──> páginas estáticas do Next.js
                                  │
                                  ├── ilhas "use client" (agendamento, busca, produtos…)
                                  └── WhatsApp (wa.me) para orçamento e agendamento
```

## Organização por funcionalidade

Cada pasta em `src/features/` tem tudo de uma funcionalidade: componentes, dados, cálculo e testes. Isso permite
mudar os produtos sem tocar nos serviços, e vice-versa. As rotas em `src/app/` só compõem as funcionalidades e
definem metadados.

## Produtos

- Os produtos ficam em `site.produtos` e as categorias em `site.categoriasProdutos` (`src/config/site.ts`). Com
  `preco` vazio, o produto aparece como "Preço sob consulta". Com `foto` vazia, aparece um desenho da categoria.
- `features/produtos`: vitrine com busca e filtros, mais a "Consulta de preço", que junta os itens escolhidos numa
  mensagem para o WhatsApp.

## Simulador (removido)

O simulador de rebaixamento saiu do site em 16/12/2026, a pedido da oficina. `/simulador` redireciona para a
página inicial (`next.config.ts`). Uma versão anterior está no histórico do Git (commit 23caaee).

## Qualidade

| Camada     | Ferramenta             | Onde                       |
| ---------- | ---------------------- | -------------------------- |
| Formatação | Prettier               | `.prettierrc.json`         |
| Lint       | ESLint 9 + regras Next | `eslint.config.mjs`        |
| Tipos      | TypeScript estrito     | `tsconfig.json`            |
| Unidade    | Vitest                 | `src/**/*.test.ts`         |
| Navegador  | Playwright             | `e2e/` (desktop e celular) |
| CI         | GitHub Actions         | `.github/workflows/ci.yml` |
| Deps       | Dependabot             | `.github/dependabot.yml`   |

## Decisões

Registradas em `docs/decisoes/`.
