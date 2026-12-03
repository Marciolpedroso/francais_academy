# Test Strategy — v2

## Pirâmide
- Unit: services, scoring, scheduling, mapping, validation.
- Integration: API + SQLite + migrations + file storage.
- Contract: Pydantic/JSON Schema and API response snapshots.
- E2E: first-run, lesson, attempt, review, writing, speaking, TEF simulation, backup/restore.
- Offline: disable network and run essential flows.
- Accessibility: keyboard, focus, contrast, labels, screen-reader smoke tests.

## Casos críticos
1. Uma aula aberta não altera mastery.
2. Tentativa salva uma única vez sob retry.
3. Prova submetida é imutável.
4. Cartão de revisão atualiza due date corretamente.
5. Score mapping usa finalidade e escala corretas.
6. Backup inválido não substitui banco atual.
7. Asset com path traversal é rejeitado.
8. Aplicação inicializa sem rede e sem CDN.
9. Migrações preservam dados.
10. Conteúdo inválido não aparece como publicado.

## Qualidade
CI local deve executar lint, typecheck, unit, integration e schema validation. Cobertura percentual não substitui cobertura de cenários críticos.
