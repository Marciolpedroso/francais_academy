# ADR-002 — Gerenciador JavaScript

**Status:** proposed  
**Data:** 2026-12-03

## Decisão proposta

Adotar npm, já disponível na máquina, com `package-lock.json` versionado. Não adicionar pnpm ou yarn sem benefício concreto e aprovação.

## Consequências

Menos pré-requisitos para o primeiro setup. O lockfile só será criado quando M1 for autorizada e as dependências forem escolhidas.
