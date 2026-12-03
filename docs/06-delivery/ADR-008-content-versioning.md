# ADR-008 — Versionamento e migração de conteúdo

**Status:** proposed  
**Data:** 2026-12-03

## Decisão proposta

Manter `content_id` e slug estáveis; versionar conteúdo publicado com versão semântica, checksum e manifesto. Conteúdo publicado é imutável; mudanças criam nova versão. Tentativas guardam a versão apresentada. Migrações de dados do usuário continuam sob Alembic, separadas de versões de conteúdo.

## Consequências

Permite auditoria e reprodução histórica, mas exige política clara de publicação, compatibilidade do schema e retenção de versões.
