# ADR-006 — Estratégia de distribuição

**Status:** proposed  
**Data:** 2026-12-03

## Decisão proposta

Começar com execução local documentada em modo desenvolvimento/produção local. Adiar instalador e empacotamento autônomo para M12, após backup, migrações e atualização estarem estáveis.

## Consequências

M1 não precisa resolver assinatura de executáveis ou instalador. M12 deverá definir atualização, rollback, diretórios de dados e preservação do usuário.
