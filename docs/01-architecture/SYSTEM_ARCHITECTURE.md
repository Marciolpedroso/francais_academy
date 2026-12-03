# System Architecture — v2

## 1. Decisão arquitetural
Monólito modular local-first. Sem microserviços ou infraestrutura cloud no MVP.

## 2. Stack baseline
- Frontend: React + TypeScript + Vite.
- UI: Tailwind CSS + shadcn/ui empacotados localmente.
- Backend: Python + FastAPI + Pydantic.
- Dados: SQLite + SQLAlchemy + Alembic.
- Testes: Vitest/Testing Library e Pytest.
- Mídia: diretório local versionado por asset ID; metadados no SQLite.
- Gráficos: biblioteca local selecionada por ADR.

## 3. Diagrama
```mermaid
flowchart TD
  UI[React UI] --> API[FastAPI localhost]
  API --> C[Catalog]
  API --> L[Learning]
  API --> A[Assessment]
  API --> V[Vocabulary & Review]
  API --> W[Writing & Speaking]
  API --> T[TEF Simulation]
  API --> B[Backup/Restore]
  C --> CF[Versioned content JSON]
  L --> DB[(SQLite)]
  A --> DB
  V --> DB
  W --> DB
  T --> DB
  B --> DB
  W --> AS[Local media assets]
  T --> AS
```

## 4. Domínios e responsabilidades
- catalog: níveis, módulos, aulas, competências e pré-requisitos.
- content: schemas, parser, publicação, assets, versionamento.
- learning: sessões, eventos, progresso e domínio.
- assessment: itens, provas, tentativas, correção e rubricas.
- vocabulary: termos, cartões e revisão espaçada.
- writing: submissões, versões e feedback.
- speaking: gravações, metadados e autoavaliação.
- tef: blueprint, modos de simulação, relógio e escalas.
- analytics: projeções e indicadores derivados.
- backup: exportação, validação, restauração.

## 5. Regras de implementação
- Router fino; regras no service layer.
- Pydantic para DTOs; SQLAlchemy para persistência.
- Alembic para migrações.
- IDs de conteúdo estáveis e slugs imutáveis.
- Registrar tentativa e atualizar progresso na mesma transação quando aplicável.
- Analytics derivados sempre que possível.
- Binários grandes fora do SQLite.
- Sanitizar Markdown; não executar HTML arbitrário.
- Resolver assets dentro de diretório permitido; prevenir path traversal.
- Conteúdo publicado é imutável; atualização cria nova versão.

## 6. Offline e rede
- Backend em 127.0.0.1 por padrão.
- Nenhum CDN, fonte remota ou API remota necessária.
- Recursos externos são opcionais e marcados.
- Atualizações podem exigir internet; funcionamento diário não.
- Não prometer funcionamento offline de ASR se o modelo não estiver instalado localmente.

## 7. Segurança e privacidade
- Não expor API à LAN por padrão.
- CORS restrito à origem local.
- Validar tamanho/tipo de upload e extensão real.
- Não permitir path arbitrário em endpoints de arquivo.
- Backup protegido contra sobrescrita acidental.
- Logs não devem incluir transcrições completas ou conteúdo pessoal por padrão.

## 8. Observabilidade
Logs estruturados locais com correlation ID; erros de validação de conteúdo incluem arquivo, caminho JSON e mensagem. Não coletar telemetria externa.

## 9. ADRs obrigatórios antes da implementação
- ADR-001 gerenciador Python (uv/Poetry).
- ADR-002 gerenciador JS (pnpm/npm).
- ADR-003 sistema operacional prioritário.
- ADR-004 algoritmo de repetição.
- ADR-005 ASR local e licenças/modelos.
- ADR-006 estratégia de distribuição.
- ADR-007 biblioteca de gráficos.
- ADR-008 versionamento e migração de conteúdo.

## 10. Diagrama de execução
```mermaid
sequenceDiagram
  participant U as User
  participant F as Frontend
  participant A as API
  participant S as Service
  participant D as SQLite
  U->>F: Submit exercise
  F->>A: POST attempt
  A->>S: Validate and score
  S->>D: Begin transaction
  S->>D: Save attempt + learning event
  S->>D: Update mastery projection
  S->>D: Commit
  A-->>F: Result + next review
  F-->>U: Feedback
```
