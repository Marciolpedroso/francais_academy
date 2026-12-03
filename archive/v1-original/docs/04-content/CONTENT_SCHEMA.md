# Content Schema — contrato conceitual

O schema técnico final deverá ser expresso em JSON Schema e Pydantic, versionado. Exemplo conceitual:

```json
{
  "schema_version": "1.0.0",
  "id": "A1-M01-L01",
  "level": "A1",
  "module_id": "A1-M01",
  "title": {
    "fr": "L'alphabet français",
    "pt": "O alfabeto francês"
  },
  "estimated_minutes": 25,
  "competencies": ["pronunciation", "listening", "reading"],
  "objectives": [
    {
      "id": "A1-M01-L01-OBJ01",
      "description": "Soletrar palavras simples em francês"
    }
  ],
  "blocks": [
    {
      "type": "explanation",
      "id": "block-01",
      "title": "Introduction",
      "body_md": "..."
    },
    {
      "type": "audio",
      "id": "block-02",
      "asset": "media/a1/alphabet.mp3",
      "transcript": "...",
      "duration_seconds": 35,
      "license": "original"
    },
    {
      "type": "exercise_ref",
      "id": "block-03",
      "exercise_id": "A1-M01-L01-E01"
    }
  ],
  "sources": [],
  "assessment_policy": {
    "minimum_score": 80,
    "required": true
  }
}
```

## Tipos de bloco permitidos
`heading`, `paragraph`, `explanation`, `grammar_note`, `example`, `table`, `image`, `audio`, `video`, `dialogue`, `vocabulary`, `callout`, `exercise_ref`, `writing_task`, `speaking_task`, `summary`, `source`.

## Regras de segurança
- Rejeitar propriedades desconhecidas quando schema estiver em modo estrito.
- Proibir HTML/script executável.
- Validar todos os asset paths dentro do diretório de conteúdo.
- Validar alt text, licença e atribuição para mídia.
- IDs únicos.
- Links externos opcionais e claramente marcados.
