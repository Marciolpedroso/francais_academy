# Project Charter — Français Academy
**Versão:** 1.0 | **Status:** Base aprovada para refinamento

## 1. Visão
Construir uma plataforma individual de aprendizagem de francês, local-first e prioritariamente offline, que organize um percurso CEFR A1–C1 e prepare especificamente para as quatro provas do TEF Canada. O objetivo de desempenho é NCLC 8 ou superior em cada competência, sem prometer resultado ou equivalência oficial de simulados.

## 2. Perfil e restrições
- Um único estudante; sem cadastro público, multi-tenancy ou recursos sociais.
- Prazo de preparação: 24 meses.
- Tempo-alvo: 60–90 minutos por dia, ajustável.
- Explicações: português no início; aumento progressivo do francês conforme nível e configuração.
- Interface: tema claro e escuro, com alternância manual e preferência persistida.
- Diagnóstico: opcional; usuário pode iniciar no A1 ou selecionar ponto de partida.
- Hospedagem: computador pessoal; bind de rede restrito a localhost por padrão.
- Sem assinatura, login externo ou API paga como dependência do núcleo.

## 3. Resultados esperados
1. Currículo mapeado de A1 a C1.
2. Aulas multimodais e conteúdo separado do código.
3. Exercícios objetivos e respostas abertas.
4. Avaliações com tentativas persistidas e regras de progressão.
5. Revisão espaçada e caderno de erros.
6. Treino de listening, reading, writing e speaking.
7. Simulados TEF Canada com formatos e tempos públicos reproduzidos de forma original.
8. Progresso, planejamento, relatórios e backups.
9. Funcionamento offline das funções essenciais.

## 4. Fora de escopo inicial
- Plataforma pública/multiusuário.
- Sincronização cloud obrigatória.
- Tutor de IA obrigatório.
- Certificação CEFR ou previsão garantida de NCLC.
- Cópia de provas protegidas, bancos vazados ou materiais sem licença.
- Substituição de examinador humano na avaliação oficial da produção oral/escrita.

## 5. Princípios
- Conteúdo pedagógico não fica embutido em componentes React.
- Dados do aluno e conteúdo curricular são separados.
- Não se libera nível por mera visualização de aulas.
- Cada competência é acompanhada separadamente.
- Resultados estimados são identificados como estimativas.
- Mudanças em requisitos, escalas TEF ou tabelas NCLC devem ser versionadas.
- Privacidade local e backup verificável são requisitos de primeira classe.

## 6. Critério de sucesso
O produto é utilizável quando o aluno consegue estudar offline, concluir aulas, realizar avaliações, receber feedback, acompanhar lacunas, revisar erros, fazer simulados e recuperar seu histórico após backup/restauração.
