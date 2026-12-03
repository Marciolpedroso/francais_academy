# Content Engine — v2

## Pipeline
1. Autor escreve arquivo JSON/YAML seguindo schema.
2. Validador estrutural executa JSON Schema.
3. Validador semântico verifica IDs, referências, pré-requisitos, ordem e assets.
4. Validador pedagógico sinaliza ausência de objetivos, prática, transferência, solução ou rubrica.
5. Revisor humano aprova língua, precisão e adequação CEFR.
6. Publicador gera manifesto, checksum e versão imutável.
7. Aplicação carrega somente conteúdo publicado.

## Estados
`draft → structurally_valid → pedagogically_reviewed → approved → published → deprecated`.
Nenhuma etapa automática substitui revisão humana.

## Versionamento
- `content_id` permanece estável.
- `content_version` incrementa quando conteúdo publicado muda.
- tentativa mantém referência à versão apresentada.
- asset tem ID, checksum, licença, atribuição e metadados.

## Política de falhas
Conteúdo inválido não derruba a aplicação inteira: registrar erro, excluir o item da navegação e oferecer relatório ao administrador local. Não substituir silenciosamente por placeholder.
