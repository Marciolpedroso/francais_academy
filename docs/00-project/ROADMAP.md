# Roadmap

## Princípio
Entregar fatias verticais funcionais. Não criar primeiro todas as telas vazias nem produzir milhares de itens antes de validar o motor de conteúdo.

### Fase 0 — Discovery e documentação
- Validar PRD, arquitetura, currículo e critérios.
- Criar ADRs para decisões relevantes.
- Validar escala TEF/NCLC e direitos de conteúdo.
**Saída:** documentação aprovada.

### Fase 1 — Foundation
- Repositório, lint, format, testes, CI local.
- FastAPI, React/Vite, SQLite, SQLAlchemy e migrations.
- Shell de navegação, tema claro/escuro.
- Settings e health endpoint.
**Saída:** aplicação sobe localmente e persiste preferências.

### Fase 2 — Content engine
- Schemas Pydantic/JSON Schema.
- Importador e validador de conteúdo.
- Renderizador de blocos.
- Uma aula vertical de demonstração.
**Saída:** adicionar aula por arquivo sem alterar frontend.

### Fase 3 — Academic engine
- Cursos, níveis, módulos, aulas.
- Exercícios e correção objetiva.
- Tentativas, notas, progressão e recuperação.
**Saída:** percurso demonstrável com pacote piloto A1.

### Fase 4 — Learning tools
- Vocabulário, flashcards, revisão espaçada.
- Caderno de erros.
- Study planner e dashboard.
**Saída:** ciclo de estudo diário funcional.

### Fase 5 — Competências
- Reading/listening com mídia local.
- Writing com versões e rubricas.
- Speaking com gravação local.
**Saída:** quatro competências treináveis.

### Fase 6 — TEF Center
- Simulações por seção.
- Cronômetros e regras de navegação.
- Rubricas de expressão.
- Mapeamento de pontuação versionado.
**Saída:** simulados originais, sem alegar equivalência oficial.

### Fase 7 — Conteúdo completo
- Produção e validação de A1, A2, B1, B2, C1.
- Pacotes de áudio e imagens.
- Auditoria de cobertura e progressão.
**Saída:** currículo completo publicado gradualmente.

### Fase 8 — Hardening
- Teste offline após desconexão.
- Backup/restauração.
- Segurança local.
- Testes de regressão e usabilidade.
**Saída:** release local estável.

## Portões de qualidade
Nenhuma fase avança se:
- testes críticos falham;
- migrações não são reproduzíveis;
- conteúdo não valida;
- regressão quebra dados anteriores;
- requisito offline foi violado.
