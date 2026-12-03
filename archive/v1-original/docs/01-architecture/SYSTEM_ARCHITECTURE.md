# System Architecture

## 1. Estilo
Monólito modular local-first. Não usar microserviços, Kubernetes, autenticação multiusuário ou infraestrutura cloud no MVP.

## 2. Stack aprovada como baseline
- Frontend: React + TypeScript + Vite.
- UI: Tailwind CSS + shadcn/ui (componentes locais, sem CDN).
- Backend: Python + FastAPI + Pydantic.
- Persistência: SQLite + SQLAlchemy + Alembic.
- Testes: Vitest/Testing Library e Pytest.
- Gráficos: biblioteca local compatível com React (ex.: Recharts).
- Áudio: APIs nativas do navegador com arquivos locais.
- Empacotamento: scripts locais e documentação para Windows/macOS/Linux; escolher um sistema-alvo após inspeção do ambiente.

## 3. Diagrama lógico
```mermaid
flowchart TD
  UI[React UI] --> API[FastAPI]
  API --> AUTH[Local access guard]
  API --> A[Academy service]
  API --> E[Exercise and assessment service]
  API --> V[Vocabulary and review service]
  API --> P[Progress and planner service]
  API --> T[TEF simulation service]
  A --> DB[(SQLite)]
  E --> DB
  V --> DB
  P --> DB
  T --> DB
  A --> CONTENT[Versioned content files]
  T --> MEDIA[Local media assets]
  API --> BACKUP[Backup/export service]
```

## 4. Limites de domínio
- `catalog`: níveis, módulos, aulas, competências.
- `content`: parsing, schemas, assets, publicação.
- `learning`: sessões, progresso, domínio.
- `assessment`: questões, tentativas, scoring.
- `vocabulary`: termos e revisão.
- `writing`: submissões e versões.
- `speaking`: gravações e metadados.
- `tef`: estrutura, simulados, escalas.
- `analytics`: métricas derivadas.
- `backup`: exportação/restauração.

## 5. Regras de implementação
- Router/controller fino; regras no service layer.
- Acesso a dados via repositories quando isso reduzir acoplamento, sem abstrações artificiais.
- Pydantic para DTOs; SQLAlchemy para persistência.
- Alembic para migrações.
- IDs estáveis e slugs imutáveis para conteúdo.
- Transações para registrar tentativa e atualizar progresso.
- Analytics derivados sempre que possível; não duplicar métricas mutáveis sem necessidade.
- Não armazenar binários grandes no SQLite; guardar assets em diretório e metadados/paths no banco.
- Sanitizar Markdown/HTML; não executar HTML arbitrário de conteúdo.
- Usar caminhos relativos e resolver assets dentro de diretório permitido (prevenir path traversal).

## 6. Offline e rede
- Backend escuta em `127.0.0.1` por padrão.
- Frontend pode ser servido localmente pelo backend ou por processo local documentado.
- Nenhum recurso essencial carregado de CDN.
- Fontes, ícones e bibliotecas incluídos localmente.
- Recursos externos identificados como opcionais e com indicação de conexão necessária.
- PWA é opcional; não sacrificar confiabilidade do armazenamento local.

## 7. Acessibilidade e UX
- Navegação por teclado.
- Foco visível.
- Labels e mensagens de erro claras.
- Contraste adequado em ambos os temas.
- Não depender apenas de cor para indicar aprovação.
- Preferências persistidas.
- Layout responsivo, desktop-first.

## 8. Decisões ainda abertas (ADR obrigatório)
- Gerenciador de pacotes Python (uv ou Poetry).
- Gerenciador de pacotes JS (pnpm ou npm).
- Sistema operacional principal.
- Biblioteca de gráficos.
- Algoritmo final de repetição espaçada.
- Motor local de transcrição/ASR.
- Formato final de distribuição/instalador.
