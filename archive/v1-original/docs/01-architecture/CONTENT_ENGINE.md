# Content Engine

## Objetivo
Adicionar ou atualizar aulas por arquivos versionados, sem alterar componentes de interface.

## Pipeline
1. Descoberta de arquivos no diretório de conteúdo.
2. Parsing JSON/Markdown estruturado.
3. Validação JSON Schema/Pydantic.
4. Validação semântica: IDs, referências, respostas, assets, nível, competência, duração.
5. Auditoria de mídia e licença.
6. Preview.
7. Publicação/importação transacional.
8. Relatório de erros.

## Regras
- Conteúdo publicado é imutável por versão; alterações criam nova versão.
- IDs nunca são reutilizados.
- Toda questão objetiva tem resposta correta e explicação.
- Toda questão aberta tem instrução e rubrica.
- Vídeo remoto não conta como conteúdo offline.
- Imagens devem ter alt text e fonte/licença.
- Áudio deve ter transcrição, falante/variante quando conhecido e duração.
- Nenhum conteúdo pode conter scripts executáveis.
- Conteúdo francês passa por revisão linguística humana/competente.
