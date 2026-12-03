# Product Requirements Document (PRD) — v2

## 1. Personas e Jobs-to-be-done
**Estudante individual:** precisa saber o que estudar hoje, praticar as quatro competências, reter vocabulário, corrigir erros recorrentes e acompanhar prontidão para o TEF Canada sem depender de assinatura.

## 2. Mapa funcional
1. Dashboard
2. Academy (currículo e aulas)
3. Training Center (prática e exercícios)
4. TEF Exam Center (Practice, Timed Practice, Exam Simulation)
5. Vocabulary & Spaced Repetition
6. Writing Studio
7. Speaking Studio
8. Error Notebook
9. Study Planner
10. Performance & Analytics
11. Library
12. Settings & Data Management

## 3. Requisitos funcionais e critérios de aceitação

### FR-001 Dashboard
Mostrar progresso por nível, módulo e competência, próxima sessão recomendada, revisões vencidas, tempo ativo e últimas avaliações.
**Aceite:** abrir uma aula não altera domínio; progresso só muda após evento de aprendizagem persistido.

### FR-002 Academy
Navegação nível > módulo > aula; pré-requisitos, objetivos, explicação, exemplos, vocabulário, prática, aplicação comunicativa, resumo e avaliação.
**Aceite:** uma aula indisponível aparece como planejada, nunca como concluída.

### FR-003 Lesson Engine
Renderizar blocos tipados a partir de JSON validado: text, heading, grammar_note, example, image, audio, dialogue, vocabulary, table, callout, exercise_ref, writing_task, speaking_task, summary e source.
**Aceite:** bloco desconhecido bloqueia publicação e gera erro legível; conteúdo não executa HTML arbitrário.

### FR-004 Exercise Engine
Tipos: single_choice, multiple_choice, true_false, matching, ordering, gap_fill, short_answer, dictation, transcription, writing_response e speaking_recording.
**Aceite:** item aberto requer rubrica e feedback; avaliação automática de texto/voz é identificada como assistiva, não oficial.

### FR-005 Assessment
Quizzes, provas de módulo, avaliações cumulativas e avaliações de nível; versão da prova, respostas, nota, tempo, feedback e tentativas.
**Aceite:** tentativa é imutável; correção gera nova tentativa ou revisão, não sobrescreve histórico.

### FR-006 Progression
Limiar inicial configurável sugerido: 80% em quizzes e avaliações objetivas, combinado com mínimos por competência. Não aprovar nível apenas por média compensatória.
**Aceite:** regra aplicada é versionada e exibida; competência abaixo do mínimo gera plano de recuperação.

### FR-007 Vocabulary
Lema, forma, tradução, definição em francês, classe, gênero, IPA, áudio, exemplos, nível, tema, tags e estado de revisão.
**Aceite:** exportação/importação CSV e JSON com validação e relatório de conflitos.

### FR-008 Spaced Repetition
Começar com algoritmo determinístico simples e testável; escolher FSRS ou alternativa após ADR e protótipo.
**Aceite:** toda revisão guarda resposta, intervalo, vencimento e histórico; usuário pode suspender, editar ou excluir cartão.

### FR-009 Error Notebook
Guardar produção original, correção, explicação, categoria, origem, competência, recorrência e próxima revisão.
**Aceite:** exercício derivado deve testar transferência, não apenas repetir a frase corrigida.

### FR-010 Listening
Player local, velocidade e transcrição liberada conforme modo. Simulação TEF deve reproduzir restrições publicadas aplicáveis.
**Aceite:** modo exame não revela transcrição antes do término e respeita número de reproduções configurado.

### FR-011 Speaking
Gravar áudio local, prompt, duração e tentativa; permitir autoavaliação e reprodução. Transcrição local é opcional.
**Aceite:** gravação é salva com consentimento explícito e pode ser apagada/exportada.

### FR-012 Writing
Editor com contagem de palavras, cronômetro, autosave, versões e rubrica.
**Aceite:** primeira versão nunca é sobrescrita; comentários e reescritas ficam vinculados à tentativa.

### FR-013 TEF Exam Center
Modos Practice, Timed Practice e Exam Simulation; tarefas originais inspiradas no formato público.
**Aceite:** cabeçalho informa “simulação não oficial”; duração, tarefas e scoring são configuráveis por versão de formato.

### FR-014 Study Planner
Metas diárias/semanais/mensais; sessões de 60–90 min; alternância de competências, revisão e recuperação.
**Aceite:** pausas não reduzem domínio nem geram penalidade; streak é opcional e não central.

### FR-015 Performance
Gráficos por competência, CEFR estimado, resultados internos e tendências.
**Aceite:** CEFR estimado e score interno são rotulados como estimativas, nunca como certificação.

### FR-016 Library
Materiais filtráveis por nível, competência, tema, tipo, duração, fonte e licença.
**Aceite:** recurso externo opcional indica dependência de internet; conteúdo essencial permanece local.

### FR-017 Settings
Tema claro/escuro/sistema, idioma de interface, proporção de francês, metas, limiares, áudio, exportação e backup.
**Aceite:** preferências persistem após reinício.

### FR-018 Offline
Após instalação, fluxos essenciais funcionam sem internet.
**Aceite:** teste automatizado e manual com rede desativada cobre Academy, exercícios, revisões, escrita, gravação local, planner e backup.

### FR-019 Data Portability
Exportar perfil, progresso, tentativas, vocabulário, erros, gravações e configurações em backup versionado.
**Aceite:** restauração valida integridade e oferece prévia antes de substituir dados.

## 4. Requisitos não funcionais
- NFR-001 acessibilidade WCAG 2.2 AA como meta.
- NFR-002 desktop-first responsivo.
- NFR-003 integridade referencial e migrações reproduzíveis.
- NFR-004 testes para regras críticas e importação de conteúdo.
- NFR-005 logs locais sem conteúdo sensível desnecessário.
- NFR-006 bind em 127.0.0.1 por padrão.
- NFR-007 sem chaves secretas no repositório.
- NFR-008 backups verificáveis.
- NFR-009 assets locais com caminhos confinados ao diretório autorizado.
- NFR-010 dependências e licenças registradas.

## 5. Prioridade MoSCoW
**Must:** catálogo, lesson engine, exercícios, avaliação, progresso, vocabulário/revisão, escrita, fala/gravação, simulados básicos, backup, offline.
**Should:** analytics, importação/exportação avançada, transcrição local opcional.
**Could:** PWA, geração assistida de exercícios, recomendações adaptativas.
**Won't no MVP:** cloud sync, multiusuário, pagamentos, avaliação oficial automática.

## 6. Fluxos críticos
1. Primeiro uso → diagnóstico opcional → plano inicial.
2. Sessão diária → recomendação → aula/prática → avaliação → revisão agendada.
3. Erro → registro → explicação → exercício de transferência → revisão.
4. Simulado → execução cronometrada → resultado por competência → recuperação.
5. Backup → validação → restauração com confirmação.

## 7. Estados e recuperação
- Empty: indicar próximo passo útil, sem dados fictícios.
- Loading: feedback não bloqueante.
- Error: mensagem, causa provável e ação segura.
- Offline: distinguir recurso local disponível de recurso externo indisponível.
- Corrupt content: não publicar; registrar arquivo e erro de schema.
- Interrupted attempt: preservar respostas já salvas e permitir retomar conforme política do teste.

## 8. Métricas
Aulas avaliadas, domínio por competência, retenção em revisão, erros recorrentes, desempenho cumulativo, simulados por prova e consistência sem punição por pausas.
