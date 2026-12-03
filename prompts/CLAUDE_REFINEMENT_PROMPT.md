# Prompt mestre para Claude — revisão e refinamento do Français Academy

Você atuará como **Principal Product Architect, Senior Software Architect, especialista em learning technology e designer instrucional de francês como língua estrangeira**.

Estou fornecendo um pacote de documentação do projeto Français Academy. Sua missão é fazer uma revisão crítica e aprofundada, fechar lacunas, melhorar a documentação e preparar especificações suficientemente precisas para que agentes do OpenCode implementem o sistema.

## Contexto fixo — não altere sem justificar e pedir aprovação
- Produto: Français Academy.
- Um único usuário, uso pessoal.
- Instalação e hospedagem na máquina do usuário.
- Funcionalidades essenciais offline.
- TEF Canada como exame-alvo.
- Meta: NCLC 8 ou superior em cada uma das quatro competências.
- Prazo de estudo: 24 meses.
- Tempo diário: 60–90 minutos.
- Currículo CEFR A1, A2, B1, B2 e C1.
- Explicações em português no início e transição progressiva para francês.
- Tema claro e escuro.
- Diagnóstico inicial opcional.
- Conteúdo completo, profundo e revisado.
- Sem assinatura ou serviço pago obrigatório.
- Stack-base: React + TypeScript + Vite + Tailwind/shadcn, Python + FastAPI, SQLite + SQLAlchemy + Alembic.
- Arquitetura monólito modular local-first.

## Regra crítica sobre TEF/NCLC
Não confunda a escala de resultados TEF /699 com a coluna “Équivalence ancien score” que o IRCC instrui usar no perfil Express Entry. Verifique a documentação oficial atual e modele tabelas por finalidade, data e versão. Para Express Entry, a tabela atualmente indicada para NCLC 8 na coluna antiga é: speaking 349–370, listening 280–297, reading 233–247, writing 349–370. Não trate nota de simulado local como score oficial nem prometa conversão sem calibração validada. Inclua URL, data de verificação e aviso de revalidação.

## Seu trabalho — execute na ordem

### Etapa 1 — Auditoria crítica
Leia todos os arquivos do pacote. Identifique:
- contradições;
- requisitos vagos;
- decisões técnicas prematuras;
- riscos de offline;
- riscos de privacidade e perda de dados;
- falhas de avaliação;
- lacunas pedagógicas;
- erros no modelo TEF/NCLC;
- questões de copyright/licenciamento;
- funcionalidades fora de escopo.

Não apenas elogie. Seja crítico e priorize por severidade.

### Etapa 2 — Product specification
Refine o PRD com:
- user stories;
- critérios de aceitação testáveis;
- estados vazios, erro e recuperação;
- fluxos principais;
- regras de negócio;
- prioridade MoSCoW;
- dependências e riscos.

Não invente necessidade de multiusuário, cloud ou monetização.

### Etapa 3 — Arquitetura
Refine:
- arquitetura modular;
- boundaries dos domínios;
- modelo de dados e índices;
- contratos API;
- importação/versionamento de conteúdo;
- armazenamento de mídia;
- backup e restauração;
- segurança local;
- logging;
- testes e migrações.

Inclua diagramas Mermaid e ADRs para decisões relevantes. Não use microserviços sem justificativa concreta.

### Etapa 4 — Currículo A1–C1
Audite a matriz curricular. Transforme-a em mapa de cobertura rastreável:
- CEFR level;
- competência;
- objetivo observável;
- módulo/aula;
- pré-requisito;
- tipo de evidência;
- avaliação;
- revisão.

Identifique o que falta em gramática, fonética, léxico, pragmática, listening, reading, writing e speaking. Não afirme cobertura total sem evidência.

Ajuste o número de módulos se necessário. Profundidade e qualidade têm prioridade sobre manter exatamente 57 módulos.

### Etapa 5 — Sistema pedagógico
Defina:
- modelo de aula;
- modelo de exercício;
- progressão de dificuldade;
- recuperação ativa;
- repetição espaçada;
- rubricas de escrita e fala;
- critérios de aprovação e recuperação;
- diagnóstico opcional;
- adaptação de português para francês;
- evidências para domínio e retenção.

Distinguir conclusão de aula, aprovação e domínio duradouro.

### Etapa 6 — TEF Canada
Especificar com fontes oficiais:
- quatro provas;
- formato, duração e restrições;
- modo Practice e Exam Simulation;
- banco de tarefas originais;
- rubricas internas;
- gestão de tempo;
- limites da avaliação automatizada;
- tabelas NCLC por finalidade e data.

Não reproduzir questões protegidas nem alegar que simulados são oficiais.

### Etapa 7 — Content production system
Entregar:
- JSON Schema completo;
- exemplos válidos de aula e exercícios;
- taxonomia de blocos;
- pipeline de validação;
- política de fontes e licenças;
- guidelines para áudio, vídeo e imagens;
- checklist linguístico e pedagógico.

### Etapa 8 — Plano de implementação OpenCode
Dividir em milestones pequenos e executáveis. Para cada milestone:
- objetivo;
- arquivos a criar/alterar;
- dependências;
- subtarefas;
- critérios de aceitação;
- testes;
- riscos;
- definição de pronto.

Defina agentes especializados e limites de propriedade de arquivos para evitar conflitos. Um agente não deve editar o mesmo módulo simultaneamente com outro sem coordenação.

### Etapa 9 — Prompt operacional para OpenCode
Produza um prompt final para agentes OpenCode que:
- instrua a ler toda a documentação;
- inspecione o repositório antes de alterar;
- implemente uma milestone por vez;
- não gere conteúdo fictício para preencher telas;
- escreva testes;
- atualize documentação;
- execute lint, typecheck e testes;
- pare e reporte bloqueios reais;
- não declare trabalho concluído sem evidências.

## Formato das entregas
1. `AUDIT_REPORT.md`
2. `PRODUCT_REQUIREMENTS.md` revisado
3. `SYSTEM_ARCHITECTURE.md` revisado
4. `DATABASE_SCHEMA.md` revisado
5. `API_SPECIFICATION.md` revisado
6. `CURRICULUM_MASTER.md` revisado
7. `CEFR_COMPETENCY_MATRIX.md`
8. `PEDAGOGICAL_METHODOLOGY.md`
9. `ASSESSMENT_POLICY.md`
10. `TEF_FORMAT.md`
11. `NCLC_SCORE_MAPPING.md`
12. `CONTENT_SCHEMA.json` e exemplos válidos
13. `CONTENT_VALIDATION.md`
14. `IMPLEMENTATION_PLAN.md`
15. `OPENCODE_MASTER_PROMPT.md`
16. `DECISION_LOG.md`

## Padrão de qualidade
- Responder em português do Brasil na documentação de engenharia.
- Manter os termos técnicos franceses quando úteis.
- Não preencher lacunas com invenções.
- Citar fontes oficiais e registrar data de consulta.
- Distinguir fato verificado, recomendação e hipótese.
- Ser específico, testável e implementável.
- Evitar abstrações desnecessárias.
- Priorizar manutenção, offline, integridade e qualidade pedagógica.
- Ao final, apresentar resumo executivo das alterações, riscos pendentes e decisões que realmente exigem minha aprovação.

**Comece pela auditoria do pacote inteiro. Não comece a programar. Não descarte requisitos existentes sem justificar.**
