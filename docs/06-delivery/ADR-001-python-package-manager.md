# ADR-001 — Gerenciador Python

**Status:** proposed  
**Data:** 2026-12-03

## Contexto

O projeto precisa de dependências Python fixadas e instalação local repetível. `uv` e Poetry não estão instalados; Python 3.14.7 está disponível.

## Decisão proposta

Adotar `uv` como gerenciador preferencial, com lockfile, após aprovação e validação de compatibilidade. Até essa decisão ser aprovada, não instalar nada. `venv` + `pip` com arquivo de requisitos fixado permanece fallback explícito.

## Consequências

Requer obter `uv` no ambiente ou documentar o fallback. A versão Python deve ser fixada após teste de compatibilidade das bibliotecas.
