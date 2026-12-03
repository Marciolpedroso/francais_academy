# API Specification — baseline

Prefixo: `/api/v1`

## Endpoints sugeridos
- `GET /health`
- `GET /catalog/levels`
- `GET /catalog/levels/{level}/modules`
- `GET /modules/{module_id}/lessons`
- `GET /lessons/{lesson_id}`
- `POST /lessons/{lesson_id}/start`
- `POST /lessons/{lesson_id}/complete`
- `GET /assessments/{assessment_id}`
- `POST /assessments/{assessment_id}/attempts`
- `POST /attempts/{attempt_id}/answers`
- `POST /attempts/{attempt_id}/submit`
- `GET /progress/overview`
- `GET /progress/competencies`
- `GET /vocabulary`
- `POST /vocabulary`
- `GET /reviews/due`
- `POST /reviews/{card_id}/answer`
- `GET /errors`
- `POST /errors`
- `GET /planner/today`
- `POST /study-sessions`
- `POST /writing-submissions`
- `POST /speaking-recordings/metadata`
- `GET /tef/profiles`
- `POST /tef/simulations`
- `GET /settings`
- `PATCH /settings`
- `POST /backup/export`
- `POST /backup/validate`
- `POST /backup/restore`

## Regras
- OpenAPI gerado pelo FastAPI.
- Schemas de request/response explícitos.
- Erros consistentes (`code`, `message`, `details`).
- Paginação em coleções.
- Não aceitar caminhos de arquivo arbitrários enviados pelo frontend.
- Upload de gravação com tamanho/duração limitados e validação MIME.
- Operações de avaliação idempotentes quando aplicável.
- Registrar política de pontuação usada em cada tentativa.
