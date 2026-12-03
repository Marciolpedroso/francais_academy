# M0 — Relatório de Reconhecimento

**Data:** 2026-12-03  
**Status:** concluída para análise; aprovação explícita necessária antes da M1

## 1. Escopo executado

- Leitura integral dos 30 documentos da árvore ativa `docs/`, de `README.md` e de `prompts/OPENCODE_MASTER_PROMPT.md`.
- Inspeção da árvore de arquivos, conteúdo curricular e artefatos JSON existentes.
- Verificação do sistema operacional, runtimes, gerenciadores e ferramentas sem instalar dependências.
- Análise da arquitetura planejada, dos contratos de conteúdo e das decisões abertas.
- Nenhuma funcionalidade foi implementada e nenhum arquivo de aplicação foi criado.

## 2. Estrutura encontrada

| Área | Estado observado |
|---|---|
| `docs/` | 30 documentos de produto, arquitetura, pedagogia, TEF, conteúdo, qualidade e entrega |
| `content/` | 5 arquivos: índice curricular, estatísticas, rastreabilidade CSV, mapeamentos TEF/NCLC e um exemplo de aula |
| `archive/v1-original/` | cópia preservada da documentação/artefatos anteriores |
| `prompts/` | prompt mestre e prompt de refinamento |
| aplicação | inexistente; não há `frontend/` nem `backend/` |
| testes/configuração | inexistentes; não há manifests, lockfiles, CI, Docker ou configuração de teste |
| controle de versão | não há `.git`; `git status` e `git rev-parse` falharam com “not a git repository” |

Na inspeção inicial, o filesystem continha 63 arquivos, totalizando 361.759 bytes: 55 Markdown, 7 JSON e 1 CSV. Os artefatos desta M0 foram adicionados depois dessa medição.

## 3. Estado do conteúdo

- O índice foi validado por parsing JSON e contém 5 níveis, 57 módulos e 399 tópicos planejados.
- A distribuição observada é A1 10/70, A2 11/77, B1 12/84, B2 12/84 e C1 12/84.
- Todos os tópicos do índice estão marcados como `planned`; não há aulas publicadas.
- Os cinco JSON ativos foram parseados com sucesso.
- `content/examples/lesson-example-a1.json` é explicitamente `draft`, portanto não constitui conteúdo publicado.
- O exemplo não inclui `prerequisites`, `review` ou `assets` descritos na documentação; a avaliação `short_answer` também não apresenta `rubric_id`. Isso é aceitável apenas como exemplo de rascunho, mas precisa ser resolvido antes do pipeline de publicação.

## 4. Ambiente verificado

| Item | Resultado | Evidência |
|---|---|---|
| OS | disponível | Windows 11 Pro 64-bit, build 26300 |
| PowerShell | disponível | 5.1.26100.9818 |
| Python | disponível | 3.14.7 |
| Node.js | disponível | v24.19.0 |
| npm | disponível | 11.17.0 |
| Git | executável disponível | `C:\Program Files\Git\cmd\git.exe`, mas sem repositório no diretório |
| pnpm/yarn | indisponíveis | não encontrados no PATH |
| uv/Poetry | indisponíveis | não encontrados no PATH |
| SQLite CLI | indisponível | `sqlite3` não encontrado no PATH |
| ffmpeg | indisponível | não encontrado no PATH |
| FastAPI/Pydantic/SQLAlchemy/Alembic/Pytest/jsonschema | não disponíveis | módulos Python não encontrados |

Python inclui o módulo padrão `sqlite3`, mas não há ainda aplicação, ambiente virtual ou dependências do projeto. Nenhuma instalação foi tentada.

## 5. Compatibilidade da arquitetura

### Compatível ou viável

- Windows 11 64-bit é compatível como plataforma inicial de desenvolvimento local.
- Node.js e npm permitem iniciar a futura base React/Vite sem introduzir um gerenciador adicional.
- Python está disponível, mas a versão 3.14.7 deve ser validada contra FastAPI, Pydantic, SQLAlchemy, Alembic e Pytest antes de fixação.
- SQLite pode ser usado via biblioteca Python; o CLI separado não é requisito da aplicação.
- A arquitetura de monólito modular local-first é adequada ao usuário único e ao requisito offline.

### Incompatibilidades ou lacunas

1. O estado atual não contém a aplicação mínima exigida pela M1: não há backend, frontend, banco, migrações, endpoint de health ou shell de UI.
2. Não há lockfiles nem política de ambiente, portanto a instalação ainda não é repetível.
3. O prompt exige Tailwind/shadcn local, mas o repositório não contém configuração ou dependências para isso.
4. A documentação exige um ADR para gráficos, mas não define biblioteca nem necessidade para a primeira fatia vertical.
5. O schema JSON permite `additionalProperties` em quase todos os objetos e não exige vários campos descritos em `CONTENT_SCHEMA.md`; o contrato precisa ser endurecido antes do validador.
6. A documentação de API não define porta padrão, esquema de paginação, idempotency key ou versão detalhada dos DTOs.
7. O modelo de dados lista entidades, mas ainda não define tipos, constraints completas, política de concorrência, localização do banco ou estratégia de backup.
8. Não existe registro de licenças de dependências porque nenhuma dependência foi escolhida.

## 6. Riscos e dependências

| Risco | Impacto | Mitigação recomendada |
|---|---|---|
| Python 3.14 pode não ter compatibilidade plena no momento de M1 | bloqueio de instalação ou testes | testar matriz com versão estável suportada; fixar runtime aprovado |
| ausência de Git | perda de histórico e rollback | obter aprovação para inicializar/clonar repositório antes de M1 |
| 399 tópicos não são aulas | expectativa incorreta de cobertura | tratar índice como catálogo planejado e produzir lotes revisados |
| rastreabilidade automática sem revisão humana | objetivos pedagógicos incorretos | revisão acadêmica antes de publicar conteúdo |
| divergência schema/documentação/exemplo | importação inconsistente | definir contrato canônico e testes de schema |
| ASR local e áudio | tamanho, licença, desempenho e privacidade | tornar ASR opcional e decidir modelo/licença por ADR |
| tabelas TEF/NCLC dependem de fonte atualizada | risco regulatório | revalidar antes de release e uso migratório |
| backup e mídia fora do SQLite | restauração incompleta | manifesto, checksum e teste de restauração ponta a ponta |
| escopo amplo para produto individual | atraso e complexidade | iniciar por uma fatia vertical mínima, conforme roadmap |

## 7. Decisões propostas

Os ADRs `ADR-001` a `ADR-008` registram as recomendações da M0. Em resumo:

- npm como gerenciador JavaScript inicial, com `package-lock.json`.
- `uv` como recomendação Python de longo prazo, condicionado à aprovação/instalação; `venv` + `pip` é o fallback operacional.
- Windows 11 64-bit como SO prioritário desta máquina, sem declarar suporte exclusivo ainda.
- algoritmo determinístico simples para a primeira versão de revisão espaçada; comparação com FSRS fica posterior.
- ASR não obrigatório no MVP inicial; qualquer modelo local exige avaliação de licença, tamanho e desempenho.
- distribuição inicial por execução local documentada; empacotamento fica para M12.
- gráficos simples locais inicialmente; selecionar biblioteca somente quando analytics entrar no escopo.
- conteúdo imutável por `content_id` + versão semântica + checksum e manifesto de publicação.

## 8. Milestone sugerida

**M1 — Foundation**, somente após aprovação das decisões e resolução dos bloqueios de ambiente.

Fatia recomendada: criar o esqueleto mínimo React/Vite + FastAPI + SQLite, endpoint `/health`, shell de navegação sem conteúdo fictício, tema claro/escuro, ambiente fixado e primeiro teste de inicialização local. Não iniciar conteúdo completo, TEF, ASR ou analytics em M1.

## 9. Aprovações necessárias

1. Autorizar a criação/uso de um repositório Git para o projeto.
2. Aprovar npm e a estratégia Python (`uv` ou `venv` + `pip`) e autorizar instalação apenas na M1.
3. Aprovar Windows 11 64-bit como plataforma prioritária inicial.
4. Aprovar o algoritmo simples inicial e adiar FSRS.
5. Confirmar que ASR pode permanecer opcional até uma decisão posterior.
6. Confirmar distribuição inicial por execução local, sem instalador ainda.
7. Aprovar endurecimento do contrato de conteúdo antes de M3.

## 10. Evidências e limitações

Comandos executados: inspeção de diretórios e arquivos, `git status --short --branch`, `git rev-parse --show-toplevel`, consultas de versões/disponibilidade, parsing dos JSON ativos e contagem estrutural do currículo. Não foram executados lint, typecheck, testes, build, migração ou E2E porque ainda não existe código de aplicação.

Não foi feita instalação, consulta de rede ou validação de compatibilidade de pacotes contra repositórios externos. Portanto, a disponibilidade dos runtimes não equivale à compatibilidade final do stack.
