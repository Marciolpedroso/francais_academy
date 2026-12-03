# Content Validation — v2

## Camadas
1. JSON Schema: tipos, campos obrigatórios, enums e formatos.
2. Integridade: IDs únicos, referências existentes, pré-requisitos sem ciclos.
3. Assets: arquivo existente, checksum, MIME e caminho confinado.
4. Didática: objetivos observáveis, prática, transferência, feedback e avaliação.
5. Linguística: gramática, ortografia, registro, IPA e adequação CEFR.
6. Licenciamento: autoria, fonte, licença e atribuição.
7. Revisão humana: aprovação antes de publicação.

## Bloqueios
Schema inválido, asset ausente, resposta correta exposta, fonte/licença ausente para recurso externo, rubrica ausente em tarefa aberta e referência quebrada impedem publicação.

## Saída
Relatório JSON/Markdown com severidade, arquivo, JSON pointer, regra, mensagem e sugestão. Avisos não podem ser convertidos silenciosamente em aprovação.
