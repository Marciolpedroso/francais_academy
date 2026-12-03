# Database Schema — v2

## 1. Princípios
SQLite como fonte de verdade para dados do estudante; conteúdo didático versionado em arquivos JSON; assets binários em diretório local. Todas as tabelas mutáveis possuem timestamps e IDs estáveis.

## 2. Entidades principais
| Entidade | Campos essenciais | Relações |
|---|---|---|
| content_versions | id, version, checksum, published_at | 1:N lessons |
| levels | code, title, order_index | 1:N modules |
| modules | id, level_code, title, order_index | 1:N lessons |
| lessons | id, module_id, content_version_id, status | 1:N lesson_progress |
| competencies | code, name | N:M objectives |
| objectives | id, code, description, cefr_level | N:M lessons |
| learning_sessions | id, started_at, ended_at, active_seconds | 1:N learning_events |
| learning_events | id, session_id, event_type, entity_id, occurred_at | N:1 session |
| lesson_progress | lesson_id, status, completed_at, mastery_state | N:1 lesson |
| exercise_items | id, item_version, type, payload_json, rubric_id | 1:N attempts |
| assessments | id, blueprint_version, scope, pass_policy_version | 1:N assessment_items |
| assessment_attempts | id, assessment_id, started_at, submitted_at, score | 1:N responses |
| responses | id, attempt_id, item_id, response_json, score | N:1 attempt |
| vocabulary_entries | id, lemma, translation, level, metadata_json | 1:N review_events |
| review_cards | id, entry_id, due_at, interval_days, state_json | N:1 entry |
| review_events | id, card_id, grade, reviewed_at, interval_after | N:1 card |
| error_entries | id, source_text, correction, explanation, category | 1:N error_reviews |
| writing_submissions | id, task_id, version, body, word_count | 1:N writing_feedback |
| speaking_recordings | id, task_id, file_path, duration_ms, created_at | N:1 task |
| tef_blueprints | id, version, published_at, source_url | 1:N tef_tasks |
| score_tables | id, purpose, scale, version, verified_at, source_url | 1:N score_bands |
| score_bands | id, table_id, skill, nclc_level, min_score, max_score | N:1 table |
| app_settings | key, value_json, updated_at | — |
| backup_manifests | id, app_version, schema_version, checksum, created_at | — |

## 3. Índices
- lessons(module_id, order_index), modules(level_code, order_index).
- learning_events(session_id, occurred_at), learning_events(entity_id, event_type).
- lesson_progress(status), review_cards(due_at), review_events(card_id, reviewed_at).
- assessment_attempts(assessment_id, submitted_at), responses(attempt_id, item_id).
- vocabulary_entries(lemma), error_entries(category, next_review_at).
- score_bands(table_id, skill, nclc_level).

## 4. Integridade
- Foreign keys ON.
- CHECK para estados, scores e intervalos.
- UNIQUE para content IDs/version, module order por nível, lesson order por módulo, card por entry quando aplicável.
- Tentativas submetidas são append-only.
- Gravação referenciada deve existir e permanecer dentro do diretório de mídia.

## 5. Migrações e compatibilidade
Toda alteração de schema passa por Alembic. Migrações devem ter teste upgrade e downgrade quando seguro; migração destrutiva exige backup e plano de recuperação. Não alterar diretamente banco do usuário em startup sem migração explícita.

## 6. Retenção e exclusão
Usuário pode apagar gravação, cartão, entrada de erro e histórico conforme política. Exclusão de conteúdo de curso não apaga tentativas históricas; usar tombstone/version reference.
