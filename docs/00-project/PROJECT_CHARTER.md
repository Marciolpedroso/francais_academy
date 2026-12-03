# Project Charter — Français Academy

## 1. Visão
Construir uma academia individual de francês, instalável e executável localmente, que organize estudo deliberado de A1 a C1 e desenvolva as quatro competências necessárias ao TEF Canada.

## 2. Resultado esperado
Ao final de até 24 meses de estudo consistente, o sistema deverá ter oferecido uma trilha estruturada e evidências de desempenho que permitam ao estudante decidir se está pronto para prestar o TEF Canada. A meta é NCLC 8 ou superior em compreensão oral, compreensão escrita, expressão oral e expressão escrita. A aplicação não garante aprovação nem substitui o exame.

## 3. Usuário e contexto
- Um único usuário, sem cadastro, login remoto ou multi-tenancy no MVP.
- Estudo de 60–90 minutos por dia, com flexibilidade para sessões curtas.
- Português como língua de apoio inicial; francês aumenta gradualmente conforme o nível.
- Uso offline após instalação e obtenção dos recursos locais.

## 4. Princípios não negociáveis
1. Evidência de aprendizagem acima de métricas de vaidade.
2. Conclusão, aprovação e domínio duradouro são estados distintos.
3. Conteúdo autoral ou licenciado; nenhuma cópia de itens protegidos do TEF.
4. Dados do estudante permanecem locais por padrão.
5. Cada tabela de conversão possui finalidade, fonte, versão e data.
6. Nenhuma funcionalidade essencial depende de CDN, API paga ou serviço remoto.
7. Nenhum conteúdo fictício ou placeholder deve ser apresentado como aula completa.

## 5. Fora de escopo do MVP
- Produto comercial, assinatura, pagamentos ou multiusuário.
- Sincronização cloud, comunidade ou ranking social.
- Avaliação oficial automatizada de fala/escrita.
- Reprodução de questões oficiais protegidas.
- Aplicativo móvel nativo; interface web responsiva é suficiente.
- Treinamento de modelos próprios de IA.

## 6. Restrições
Stack-base: React, TypeScript, Vite, Tailwind/shadcn, FastAPI, Pydantic, SQLite, SQLAlchemy e Alembic. Dependências devem ser fixadas e instaláveis localmente. Decisões ainda abertas constam em ADRs.

## 7. Critérios de sucesso do produto
- Instalação repetível em sistema operacional-alvo documentado.
- Funcionalidades essenciais operam sem internet.
- Backup e restauração verificados por teste.
- Conteúdo validado por schema e revisão humana.
- Progresso calculado a partir de evidências, sem inferência por simples visualização.
- Simulados registram desempenho por competência e deixam claro que são estimativas internas.
