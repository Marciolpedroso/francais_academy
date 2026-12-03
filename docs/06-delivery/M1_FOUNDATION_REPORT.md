# M1 — Relatório da Foundation

**Data:** 2026-12-03  
**Status:** implementação concluída para revisão; sem commit final  
**Revisão:** correções de tema, estilo aplicado, CORS/persistência e atualização controlada de dependências

**Entrega técnica:** pacote preparado para revisão; M1 não declarada aprovada

## Escopo entregue

- Backend FastAPI local em `127.0.0.1`, com `GET /api/v1/health`.
- Verificação do runtime SQLite usando a biblioteca padrão, sem criar tabelas de domínio.
- CORS limitado às origens locais do frontend.
- Frontend React + TypeScript + Vite com Tailwind empacotado localmente.
- Shell de navegação, estado vazio honesto e tema claro/escuro persistido em `localStorage`.
- Proxy Vite para o backend local, sem CDN, API remota ou telemetria.
- Testes unitários do endpoint, CORS, shell, navegação e persistência do tema.
- Testes dos tokens CSS claro/escuro contra as regras reais de `styles.css`.
- Teste do estilo efetivamente aplicado em `getComputedStyle` usando Happy DOM e o stylesheet real injetado no DOM de teste.
- Teste de remontagem recuperando o tema salvo.
- Instruções de instalação e execução adicionadas ao `README.md`.

## Arquivos principais

- `backend/app/config.py`
- `backend/app/database.py`
- `backend/app/main.py`
- `backend/tests/test_health.py`
- `backend/requirements.txt`
- `backend/requirements.lock`
- `backend/pytest.ini`
- `frontend/src/App.tsx`
- `frontend/src/App.test.tsx`
- `frontend/src/main.tsx`
- `frontend/src/styles.css`
- `frontend/vite.config.ts`
- `frontend/package.json` e `frontend/package-lock.json`
- `frontend/tsconfig*.json`
- `README.md`
- `docs/06-delivery/npm-audit.json`
- `.gitignore` na raiz do projeto, com o nome correto

## Dependências instaladas

### Python

Instaladas em `backend/.venv`, ignorado pelo Git:

- FastAPI 0.116.1
- Uvicorn 0.35.0
- Pydantic 2.14.4
- Pytest 8.4.1
- HTTPX 0.28.1
- dependências transitivas fixadas em `backend/requirements.lock`

### JavaScript

Instaladas em `frontend/node_modules`, ignorado pelo Git e reproduzíveis por `npm ci`:

- React 19.1.1
- Vite 7.3.8
- TypeScript 5.9.2
- Vitest 5.1.2
- Testing Library React 16.3.0
- `@types/node` 24.10.1, necessário para o teste do stylesheet no typecheck
- Happy DOM 21.0.4 para verificar estilos aplicados no ambiente Vitest
- Tailwind CSS 4.3.5 e plugin Vite local

## Evidências de teste

| Verificação | Resultado |
|---|---|
| `backend/.venv/Scripts/python.exe -m pytest -q -W default` | 3 passed, 2 deprecation warnings; sem conexões SQLite abertas após correção |
| `npm test -- --run` em `frontend/` | 4 passed com Vitest 5.1.2 |
| `npm run build` em `frontend/` | passou; TypeScript e Vite produziram `dist/` |
| Uvicorn real em `127.0.0.1:8000` | HTTP 200; SQLite reportado |
| Vite real em `127.0.0.1:5173` | HTTP 200 para a página |
| Proxy Vite `/api/v1/health` | HTTP 200 encaminhado ao backend |

Os testes Python continuam emitindo dois warnings de depreciação externos à aplicação:

- Starlette 0.47.3, em `starlette/testclient.py:51`, referencia o alias depreciado `anyio.abc.BlockingPortal`.
- FastAPI 0.116.1, em `fastapi/routing.py:234`, chama `asyncio.iscoroutinefunction`, depreciado no Python 3.14.

Recomendação: atualizar FastAPI/Starlette em uma alteração controlada quando houver versões compatíveis aprovadas, ou usar temporariamente uma versão Python suportada pelo conjunto atual. Nenhuma atualização automática foi executada. O `ResourceWarning` de conexão SQLite foi reproduzido sob `-W default` e corrigido com fechamento explícito em `backend/app/database.py`.

## Segurança e escopo

- Backend não foi iniciado em `0.0.0.0`.
- CORS não aceita origem externa.
- Não há upload, autenticação, conteúdo remoto, banco de domínio ou migrations nesta milestone.
- O frontend não apresenta currículo ou aula como publicada.
- `SQLAlchemy`, `Alembic`, entidades e persistência de domínio foram deixados para M2.

## Limitações e pendências

1. A auditoria final `npm audit --json` registra **0 vulnerabilidades**: 0 moderadas, 0 altas e 0 críticas. O JSON integral está em `docs/06-delivery/npm-audit.json`.
2. `vitest` foi atualizado explicitamente de 3.2.4 para 5.1.2 após confirmação de compatibilidade com Node 24 e Vite 7; a cadeia de `@vitest/mocker` e `tinypool` foi resolvida pelo próprio Vitest 5.1.2.
3. `vite` foi atualizado explicitamente de 7.1.7 para 7.3.8; a versão aceita Node 24 e os peers de React, Vitest e Tailwind foram verificados.
4. `tailwindcss`, `@tailwindcss/vite` e `@tailwindcss/oxide` foram atualizados conjuntamente de 4.1.13 para 4.3.5. A cadeia deixou de incluir `tar` vulnerável.
5. `happy-dom` foi atualizado explicitamente para 21.0.4, versão compatível com Node 24, para eliminar o advisory do ambiente de teste.
6. Nenhum `npm audit fix`, `npm audit fix --force` ou atualização automática foi executado. As mudanças foram declaradas no `package.json`, instaladas por `npm install` e verificadas por testes, typecheck, build, `npm ls` e auditoria.
7. O endpoint de health cria o arquivo SQLite local, mas ainda não há schema nem migração.
8. Não foi criado commit nem realizado push, conforme solicitado.
9. A aprovação dos ADRs permanece registrada como condição de governança; esta implementação segue as recomendações da M0 sem alterar as decisões.

## Fora da M1

Não foram implementados modelos SQLAlchemy, Alembic, catálogo, importação/validação de conteúdo, aulas, exercícios, progresso, vocabulário, TEF, backup ou analytics.

## Pacote de revisão

O pacote está disponível no working tree e contém:

- `backend/app/` completo;
- `backend/requirements.lock` e `backend/pytest.ini`;
- `frontend/vite.config.ts`;
- `frontend/tsconfig.json`, `frontend/tsconfig.app.json` e `frontend/tsconfig.node.json`;
- este relatório atualizado;
- `docs/06-delivery/npm-audit.json` com a saída integral de `npm audit --json`.
- `content/curriculum/`, `content/tef/`, `content/examples/` e `archive/v1-original/`, referenciados pelo README e preservados no ZIP para manter o baseline documental completo.

## Verificação da entrega final

Comandos executados novamente em 2026-12-03, a partir da raiz indicada:

| Comando | Resultado real |
|---|---|
| `backend/.venv/Scripts/python.exe -m pytest -q -W default` | passou: 3 testes; 2 warnings de depreciação externos |
| `npm test -- --run` em `frontend/` | passou: 1 arquivo, 4 testes com Vitest 5.1.2 e Happy DOM 21.0.4 |
| `npm exec -- tsc -b --pretty false` em `frontend/` | passou sem saída de erro |
| `npm run build` em `frontend/` | passou; Vite gerou `dist/` local, não incluído na entrega |
| `backend/.venv/Scripts/python.exe -m pip check` | passou: `No broken requirements found.` |
| `npm ls --depth=0` em `frontend/` | passou; dependências declaradas resolvidas |
| `npm audit --json` em `frontend/` | passou: 0 vulnerabilidades |
| verificação de referências M1 | passou: 22 referências verificadas, 0 ausentes |

Os warnings Python permanecem nos pacotes instalados: `starlette/testclient.py:51` usa o alias depreciado `anyio.abc.BlockingPortal`, e `fastapi/routing.py:234` usa `asyncio.iscoroutinefunction`. Não foram atualizadas dependências automaticamente.

## Controle de versão nesta entrega

O resultado foi mantido no working tree para revisão. Não houve `git add`, staging, commit ou push durante a preparação do pacote. O estado deve ser conferido pelo comando `git status --short --branch` antes de qualquer aprovação.

Estado observado ao final:

```text
## main...origin/main
 M README.md
?? backend/
?? docs/06-delivery/M1_FOUNDATION_REPORT.md
?? docs/06-delivery/npm-audit.json
?? francais-academy-M1-review.zip
?? frontend/
```

O pacote final é `francais-academy-M1-review.zip`. A M1 permanece pendente de aprovação técnica.

## Conteúdo referenciado pelo README

Os diretórios `content/curriculum/`, `content/tef/`, `content/examples/` e `archive/v1-original/` existem no projeto. Embora não sejam código executável da Foundation, foram incluídos no ZIP de revisão porque o README os referencia e eles fazem parte do baseline preservado.
