# Product Requirements Document (PRD)

## 1. Áreas funcionais
1. Dashboard
2. Academy
3. Training Center
4. TEF Exam Center
5. Library
6. Performance
7. Study Planner
8. Error Notebook
9. Settings / Data Management

## 2. Requisitos funcionais

### FR-001 Dashboard
Mostrar progresso real calculado a partir de aulas e avaliações concluídas; progresso por nível e competência; sessão recomendada; revisões vencidas; tempo estudado; metas; últimas tentativas; tendência de resultados. Nunca inferir domínio apenas por abrir uma página.

### FR-002 Academy
Navegar por nível > unidade/módulo > aula. Exibir objetivos, pré-requisitos, explicação, exemplos, vocabulário, mídia, exercícios, resumo e avaliação. Permitir marcar favoritos e anotações.

### FR-003 Lesson engine
Renderizar blocos de conteúdo tipados a partir de JSON validado. Suportar texto, heading, grammar_note, example, image, audio, video, dialogue, vocabulary, table, callout, exercise_ref, writing_task, speaking_task, summary e source.

### FR-004 Exercise engine
Suportar escolha única/múltipla, verdadeiro/falso, associação, ordenação, lacuna, resposta curta, ditado, transcrição, produção escrita e gravação oral. Questões abertas exigem rubrica/feedback; não atribuir nota automática confiável sem avaliador validado.

### FR-005 Assessment
Criar quizzes de aula, provas de módulo, avaliações cumulativas e avaliações de nível. Registrar versão da prova, respostas, nota, tempo, tentativas e feedback. Selecionar itens de bancos versionados e evitar repetição imediata quando possível.

### FR-006 Progression
Configuração inicial sugerida: quiz 80%; módulo 80%; unidade 80%; nível 80% agregado e mínimos por competência. A política deve ser configurável e versionada. Uma competência abaixo do mínimo impede aprovação global, mesmo que a média geral seja alta. Reprovação gera plano de recuperação.

### FR-007 Vocabulary
Armazenar lema, forma, tradução, definição em francês, classe, gênero, IPA, áudio, exemplos, nível, tema, tags e estado de revisão. Suportar import/export CSV/JSON.

### FR-008 Spaced repetition
Implementar algoritmo determinístico e testável (SM-2 simplificado ou FSRS após avaliação). Registrar resposta, facilidade, intervalo, vencimento e histórico. Usuário pode suspender, editar ou excluir cartão. Revisões vencidas entram no plano diário.

### FR-009 Error Notebook
Registrar erro original, correção, explicação, categoria, origem, nível, competência, recorrência e próxima revisão. Criar exercícios de recuperação a partir de erros, sem repetir apenas a mesma frase.

### FR-010 Listening
Player local com velocidade, pausa e transcrição liberada conforme modo. Em modo exame, respeitar regra de uma reprodução quando aplicável e impedir retorno quando a prova simulada assim exigir. O comportamento de exame deve ser parametrizado por tipo de prova.

### FR-011 Speaking
Gravar áudio localmente, associar prompt, duração e tentativa. Permitir reprodução, autoavaliação e transcrição opcional via motor local. Métricas automáticas de pronúncia são indicativas, não nota oficial.

### FR-012 Writing
Editor com contagem de palavras, cronômetro opcional, salvamento automático, versões, rubrica, comentários e reescrita. Não sobrescrever a primeira versão.

### FR-013 TEF Exam Center
Modos Practice, Timed Practice e Exam Simulation. Reproduzir estrutura pública atual do TEF Canada, com banco de questões original. Registrar resultados por prova e mapear NCLC apenas quando a tabela aplicável estiver definida.

### FR-014 Study Planner
Metas diárias/semanais/mensais; sessões de 60–90 minutos; alternância de competências; dias de revisão e recuperação; calendário local. Não punir pausas nem usar streak como medida de domínio.

### FR-015 Performance
Gráficos por competência, CEFR estimado, resultados de avaliações, evolução temporal, tempo ativo e lacunas. Distinguir estimativa interna de resultado oficial.

### FR-016 Library
Materiais filtráveis por nível, competência, tema, tipo, duração, fonte e licença. Recursos externos devem ser opcionais; conteúdo essencial deve estar local.

### FR-017 Settings
Tema claro/escuro/sistema; idioma de interface; proporção de francês nas instruções por nível; meta diária; regras de aprovação; áudio; exportação; backup; restauração.

### FR-018 Offline
Após instalação, todas as funcionalidades essenciais funcionam sem internet. Não usar CDN, fontes remotas, API remota ou imagens remotas como dependência. Instalação de atualizações e obtenção inicial de mídia podem exigir internet.

### FR-019 Data portability
Exportar dados do estudante, tentativas, vocabulário, gravações e configurações em backup versionado. Restaurar com validação e confirmação.

## 3. Requisitos não funcionais
- NFR-001: acessibilidade básica WCAG 2.2 AA como meta.
- NFR-002: responsivo, desktop-first, utilizável em tablet.
- NFR-003: performance adequada para biblioteca local extensa.
- NFR-004: integridade referencial e migrações reproduzíveis.
- NFR-005: cobertura de testes para regras críticas.
- NFR-006: logs locais sem conteúdo sensível desnecessário.
- NFR-007: nenhum segredo/API key em repositório.
- NFR-008: bind localhost por padrão; instruções explícitas para qualquer acesso LAN.
- NFR-009: conteúdo e schemas versionados.
- NFR-010: backup e restauração testados antes de release.

## 4. Métricas
- Aulas concluídas com avaliação.
- Domínio por competência.
- Retenção de vocabulário em revisões.
- Recorrência de erros.
- Resultado de avaliações cumulativas.
- Desempenho de simulados por prova.
- Consistência de estudo, sem transformar streak em objetivo principal.
