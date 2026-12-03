# Content Schema — v2

## Estrutura de uma aula
- metadata: id, version, level, module_id, title, estimated_minutes, status, language_policy.
- objectives: IDs e comportamentos observáveis.
- prerequisites: IDs de aula/objetivo.
- blocks: sequência tipada de texto, explicação, exemplo, áudio, diálogo, tabela, exercício, tarefa de fala/escrita.
- assessment: itens, critérios e feedback.
- review: prompts de recuperação e intervalo inicial.
- sources: URL/título/autor/data/licença/atribuição.
- assets: ID, caminho relativo, MIME, checksum, licença.

## Regras
IDs imutáveis; referências resolvíveis; asset local; fonte e licença obrigatórias quando conteúdo externo é usado; gabarito separado do enunciado; não incluir respostas em payload visível antes da submissão.
