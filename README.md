# Français Academy — pacote de documentação v2

**Versão:** 2.0.0  
**Data de revisão:** 2026-12-03  
**Status:** documentação de engenharia consolidada; conteúdo pedagógico ainda em produção.

## Objetivo
Aplicação pessoal, local-first e offline-first para conduzir o estudante do A1 ao C1 e prepará-lo para o TEF Canada, com meta de NCLC 8 ou superior em cada uma das quatro competências.

## Escopo fixo
- Um usuário; execução local na máquina do estudante.
- Funcionalidades essenciais offline; sem assinatura ou serviço pago obrigatório.
- React + TypeScript + Vite; Tailwind/shadcn local; Python + FastAPI; SQLite + SQLAlchemy + Alembic.
- 24 meses de preparação, 60–90 minutos por dia.
- Explicações em português no início e aumento progressivo da imersão em francês.
- Temas claro/escuro; diagnóstico inicial opcional.

## Estado real do currículo
O índice curricular de origem contém **57 módulos e 399 tópicos de aula planejados** (A1: 10 módulos; A2: 11; B1: 12; B2: 12; C1: 12). Isso é uma matriz de produção, não significa que 399 aulas completas já existam. A rastreabilidade gerada nesta versão é uma proposta inicial e exige revisão pedagógica.

## Comece por
1. `docs/00-project/PROJECT_CHARTER.md`
2. `docs/00-project/PRODUCT_REQUIREMENTS.md`
3. `docs/01-architecture/SYSTEM_ARCHITECTURE.md`
4. `docs/02-academic/CURRICULUM_MASTER.md`
5. `docs/03-tef/TEF_FORMAT.md` e `docs/03-tef/NCLC_SCORE_MAPPING.md`
6. `docs/06-delivery/IMPLEMENTATION_PLAN.md`
7. `prompts/OPENCODE_MASTER_PROMPT.md`

## Estrutura
- `docs/`: especificações de produto, arquitetura, pedagogia, TEF, conteúdo, qualidade e entrega.
- `content/curriculum/`: índice de currículo e CSV de rastreabilidade proposto.
- `content/tef/`: tabelas versionadas por finalidade.
- `content/examples/`: exemplos pedagógicos originais.
- `backend/`: runtime FastAPI local e testes da fundação.
- `frontend/`: shell React/Vite, tema local e testes da fundação.
- `prompts/`: prompts operacionais.
- `archive/v1-original/`: cópia dos documentos originais preservados.

## Execução local da M1

Requisito da máquina de desenvolvimento: Windows 11 64-bit, Python 3.14+, Node.js 24+ e npm 11+.

### Backend

No PowerShell, na raiz do projeto:

```powershell
python -m venv backend/.venv
backend/.venv/Scripts/python.exe -m pip install -r backend/requirements.lock
backend/.venv/Scripts/python.exe -m uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8000
```

Health local: `http://127.0.0.1:8000/api/v1/health`.

### Frontend

Em outro terminal:

```powershell
npm --prefix frontend ci
npm --prefix frontend run dev
```

Interface: `http://127.0.0.1:5173`. O proxy Vite encaminha `/api` para o backend local. Nenhum CDN ou serviço remoto é necessário para a fundação.

Testes:

```powershell
backend/.venv/Scripts/python.exe -m pytest -q backend
npm --prefix frontend test -- --run
npm --prefix frontend run build
```

Esta seção descreve apenas a M1. Modelos de domínio, migrações e conteúdo executável serão tratados nas milestones seguintes.

## Limites e avisos
- Simulados internos não são provas oficiais e não devem prometer equivalência psicométrica.
- O mapeamento TEF/NCLC não substitui a attestation oficial nem orientação de imigração.
- Informações oficiais mudam; a aplicação deve exibir fonte, finalidade e data de verificação.
- Os três artefatos do Claude mencionados em uma captura de tela não foram fornecidos como arquivos nesta conversa; portanto, não foram incorporados nem auditados.
