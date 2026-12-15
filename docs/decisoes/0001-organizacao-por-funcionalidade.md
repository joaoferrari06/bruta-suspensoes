# 0001 — Organização por funcionalidade

**Status:** aceita · dezembro/2026

## Contexto

O projeto começou com todos os componentes numa pasta só. Com simulador, ordem de serviço, agendamento e o painel
`/admin` a caminho, ficaria difícil saber o que depende do quê.

## Decisão

Agrupar código por funcionalidade em `src/features/<nome>/` (componentes, dados, cálculo, testes). Componentes de
layout e peças visuais genéricas ficam em `src/components/`. Rotas em `src/app/` apenas compõem.

## Consequências

- Cada funcionalidade pode ser testada e alterada isoladamente.
- Importações entre funcionalidades passam pelo `index.ts` para manter a fronteira clara.
