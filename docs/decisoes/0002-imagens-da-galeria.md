# 0002 — Imagens da galeria com `<img>`

**Status:** aceita · dezembro/2026

## Contexto

As fotos de projetos e eventos são poucas, já foram recortadas e comprimidas e são exibidas em grade com tamanho
fixo pelo CSS, além de abrirem num visualizador próprio.

## Decisão

Usar `<img loading="lazy">` nessas telas. Quando as fotos passarem a vir do painel (Supabase Storage), migrar para
`next/image` com o domínio do Supabase liberado em `next.config.ts`, para ganhar redimensionamento automático.
