# TEF Canada — NCLC mapping e risco de escala

**Atenção: existem escalas diferentes. Não misturar.**

## 1. Express Entry — equivalência antiga usada no perfil
A página do IRCC para Express Entry instrui candidatos TEF Canada a usar a coluna **“Équivalence ancien score”**. Para NCLC 8, a tabela apresentada é:

| Competência | Faixa NCLC 8 |
|---|---:|
| Expression orale | 349–370 |
| Compréhension orale | 280–297 |
| Compréhension écrite | 233–247 |
| Expression écrite | 349–370 |

NCLC 9 ou superior na tabela Express Entry: oral 371+, listening 298+, reading 248+, writing 371+.

## 2. Escala atual de resultado /699
O IRCC publica também equivalências de score /699 para testes após 10 de dezembro de 2023 em outras páginas e contextos. A tabela indicada para NCLC 8 é:
- Reading: 462–502
- Writing: 472–511
- Listening: 462–502
- Speaking: 494–517

**Não substituir automaticamente a coluna antiga da página Express Entry por essa escala /699.** O IRCC informa expressamente que, para Express Entry, deve-se inserir a “Équivalence ancien score” e não o score /699. O sistema precisa modelar finalidade e data do exame.

## 3. Implementação
Criar `score_mapping_version` com:
- exam = TEF Canada
- purpose = Express Entry (ou outro)
- effective_date / published_date
- source_url
- score_scale
- competency
- min_score / max_score
- NCLC
- notes
- last_verified_at

O usuário deve informar a finalidade migratória e data da prova. A aplicação apresenta a tabela aplicável, fonte e aviso para conferir IRCC. Não converter simulado bruto em score oficial /699 sem modelo de calibração validado.

## 4. Meta pessoal
Meta: NCLC 8 ou superior nas quatro competências. Meta de treino: margem acima do mínimo, definida como alvo interno e não como regra oficial.

## Fontes primárias
- IRCC Express Entry language test results: https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html
- Le français des affaires — TEF Canada passation: https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-canada/passation/
- Le français des affaires — TEF Canada presentation: https://www.lefrancaisdesaffaires.fr/candidat/test-evaluation-francais/tef-canada/presentation/
