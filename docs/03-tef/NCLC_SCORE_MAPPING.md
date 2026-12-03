# TEF Canada ↔ NCLC — tabelas por finalidade

**Data de verificação:** 2026-12-03

## Regra crítica
Não misturar:
1. `Score / 699`: pontuação reportada na attestation e tabela de correspondência NCLC publicada pelo TEF Canada.
2. `Équivalence ancien score`: coluna que o IRCC manda usar para inserir resultados TEF Canada no perfil Express Entry.

O IRCC afirma explicitamente que não se deve inserir no Express Entry os valores da coluna Score / 699; use a coluna Équivalence ancien score.

## NCLC 8 — Express Entry (Équivalence ancien score)
| Competência | Faixa |
|---|---:|
| Expression orale | 349–370 |
| Compréhension orale | 280–297 |
| Compréhension écrite | 233–247 |
| Expression écrite | 349–370 |

## NCLC 8 — escala Score / 699
| Competência | Faixa |
|---|---:|
| Compréhension écrite | 462–502 |
| Compréhension orale | 462–502 |
| Expression écrite | 472–511 |
| Expression orale | 494–517 |

A tabela completa está em `content/tef/nclc-score-mappings.json`, com bandas separadas e metadados de finalidade, fonte e data.

## Implementação obrigatória
- UI deve pedir finalidade ou mostrar claramente qual tabela está sendo exibida.
- Não converter automaticamente valores de uma escala para outra.
- Guardar `table_id`, versão, fonte e data junto ao resultado interpretado.
- Mostrar aviso de revalidação e encaminhar à fonte oficial.
- Se score cair fora das bandas, exibir “fora da faixa publicada”, sem extrapolar.
- Para imigração, conferir novamente a página IRCC no dia da decisão.

## Fontes
- IRCC Express Entry: https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html
- Correspondência TEF Canada Score / 699: https://tefcanada.ca/wp-content/uploads/2025/06/correspondance-tef-nclc-cmps.pdf
