# Database Schema — proposta inicial

## Entidades principais
- `cefr_levels(id, code, sort_order, description)`
- `competencies(id, code, name)` — listening, reading, writing, speaking, grammar, vocabulary, pronunciation.
- `modules(id, level_id, slug, title, order_index, status)`
- `lessons(id, module_id, slug, title, order_index, estimated_minutes, content_version, status)`
- `content_assets(id, lesson_id, asset_type, relative_path, license, attribution, checksum)`
- `exercises(id, lesson_id, exercise_type, payload_json, answer_key_json, rubric_json, difficulty, version)`
- `assessments(id, scope_type, scope_id, policy_version, question_selection_json)`
- `assessment_attempts(id, assessment_id, started_at, completed_at, score, max_score, status, feedback_json)`
- `attempt_answers(id, attempt_id, exercise_id, response_json, awarded_score, feedback_json)`
- `lesson_progress(id, lesson_id, status, completed_at, mastery_score)`
- `competency_observations(id, competency_id, level_code, source_type, observed_at, score, confidence, notes)`
- `vocabulary_items(id, lemma, translation, definition_fr, part_of_speech, gender, ipa, level_code, topic, metadata_json)`
- `vocabulary_examples(id, vocabulary_item_id, sentence_fr, translation, audio_path)`
- `review_cards(id, item_type, item_id, due_at, interval_days, ease_factor, repetitions, lapses, state)`
- `review_logs(id, review_card_id, reviewed_at, rating, previous_interval, next_interval)`
- `error_records(id, source_type, source_id, competency, category, original_response, correction, explanation, recurrence_count, status, next_review_at)`
- `study_sessions(id, started_at, ended_at, activity_type, duration_seconds, notes)`
- `writing_submissions(id, prompt_id, created_at, version_number, body, word_count, rubric_result_json)`
- `speaking_recordings(id, prompt_id, recorded_at, duration_seconds, relative_path, transcript, self_assessment_json)`
- `tef_exam_profiles(id, exam_type, mapping_version, effective_from, source_url, metadata_json)`
- `tef_simulations(id, exam_profile_id, created_at, mode, result_json, estimated_nclc_json)`
- `app_settings(key, value_json, updated_at)`
- `schema_migrations` managed by Alembic.

## Constraints
- Foreign keys enabled.
- Unique constraints para slugs dentro do escopo.
- Timestamps ISO/UTC internamente; apresentação em timezone local.
- Soft-delete somente quando necessário; preferir estados explícitos.
- Assets fora do banco com checksum e validação de existência.
- Backup inclui banco, conteúdo criado pelo usuário, gravações e manifesto de versões.
- Nunca armazenar senha porque não há login multiusuário no escopo inicial.
