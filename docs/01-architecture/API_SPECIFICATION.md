# API Specification — v2

Base URL local: `http://127.0.0.1:<port>/api/v1`. Contratos JSON; erros seguem envelope uniforme.

## 1. Envelope de erro
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "A solicitação contém dados inválidos.",
    "details": [{"field": "lesson_id", "reason": "unknown_id"}],
    "request_id": "local-correlation-id"
  }
}
```

## 2. Endpoints
| Método | Endpoint | Responsabilidade |
|---|---|---|
| GET | /health | saúde local e versão |
| GET | /catalog/levels | níveis e progresso |
| GET | /catalog/modules/{module_id} | módulo e aulas |
| GET | /lessons/{lesson_id} | conteúdo publicado |
| POST | /sessions | iniciar sessão |
| PATCH | /sessions/{id}/finish | encerrar e consolidar tempo |
| POST | /attempts | registrar tentativa |
| GET | /attempts/{id} | resultado e feedback |
| GET | /reviews/due | cartões vencidos |
| POST | /reviews/{card_id}/events | registrar revisão |
| POST | /errors | registrar erro |
| GET | /planner/today | plano do dia |
| POST | /writing/submissions | criar versão |
| POST | /speaking/recordings | registrar metadados de gravação |
| GET | /tef/blueprints | formatos de simulado disponíveis |
| POST | /tef/simulations | iniciar simulado |
| POST | /tef/simulations/{id}/submit | finalizar simulado |
| GET | /performance/summary | indicadores derivados |
| POST | /backup/export | criar backup |
| POST | /backup/validate | validar pacote |
| POST | /backup/restore | restaurar com confirmação |

## 3. Regras
- Paginação para listas extensas.
- IDs estáveis; não usar título como identificador.
- Idempotency key em submissão quando houver risco de repetição de POST.
- Tentativas e eventos são transacionais.
- Uploads validam MIME, extensão, tamanho e destino.
- Endpoints de score mapping exigem `table_id` e finalidade; não inferir automaticamente Express Entry.

## 4. Versionamento
Breaking changes incrementam versão major da API; mudanças aditivas minor. Conteúdo tem versão independente da API. Respostas devem expor `content_version` e `blueprint_version`.

## 5. Segurança local
CORS restrito, bind localhost, limite de payload, validação de caminhos e nenhuma execução de conteúdo recebido.
