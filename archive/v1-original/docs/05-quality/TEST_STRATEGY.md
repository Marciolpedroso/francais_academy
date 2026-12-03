# Test Strategy

## Backend
- Unit tests para scoring, progressão, SRS, NCLC mapping e validação de conteúdo.
- Integration tests para API + SQLite temporário.
- Testes de migração do banco.
- Testes de backup/restauração.
- Testes de path traversal e upload.

## Frontend
- Component tests para lesson renderer, question types, timer, theme e progress UI.
- E2E para completar aula, reprovar, recuperar, aprovar e restaurar progresso.
- Acessibilidade por teclado e contraste.

## Conteúdo
- Validar todos os JSONs no CI.
- Verificar links internos e assets.
- Detectar IDs duplicados.
- Garantir gabaritos.
- Relatório de cobertura CEFR.

## Casos críticos
1. Reiniciar aplicação e manter progresso.
2. Desconectar internet e concluir sessão.
3. Reprovar e confirmar bloqueio da progressão.
4. Recuperar e aprovar com nova prova.
5. Atualizar conteúdo sem apagar histórico.
6. Restaurar backup em instalação limpa.
7. Confirmar que escala NCLC selecionada corresponde à finalidade e data.
