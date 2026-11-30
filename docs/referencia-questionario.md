# Referência de segurança — questionário Persona

Documento interno para orientar a refatoração. Registra os contratos técnicos da branch `main` após a correção 18 (30/11/2026). A documentação do comportamento não substitui evidência de execução dos testes.

## Contratos a preservar

- Questionário experimental de **30 perguntas**, com cinco dimensões (`social`, `cognitiva`, `decisoria`, `organizacional`, `comportamental`), seis itens por dimensão e três invertidos por dimensão.
- Cada pergunta tem `id` estável, `revisao`, `texto`, `dimensao` e `invertida`. Respostas são inteiros de 1 a 5; pergunta não respondida usa `null`.
- A revisão global atual é 2, definida por `PersonaRevisoes.instrumentoAtual` em `persona-revisoes.js`. Cada item possui sua própria revisão (atualmente 2). O formato de armazenamento do questionário atual continua 3; parâmetros `?v=` são apenas cache.
- Ordem das perguntas sorteada evitando dimensões consecutivas iguais quando possível; ao restaurar progresso, manter a ordem existente.
- Pontuação por dimensão: para item invertido usar `6 - resposta`; calcular a média dos seis valores; converter para 0–100 com `Math.round(((media - 1) / 4) * 100)`.
- Progresso de tentativa em `sessionStorage['persona_progresso_v3']`: `version`, `totalPerguntas`, `revisaoInstrumento`, `revisoesPerguntas`, `atual`, `ordem`, `respostas`. Revisão incompatível não deve apagar silenciosamente a tentativa.
- Resultado em `sessionStorage['persona_resultado_v3']`: `version: 3`, `revisaoInstrumento`, `totalPerguntas: 30`, `scores` (objeto com as cinco dimensões). A leitura de resultados pode acrescentar `historicoId`; perfis importados podem incluir `salvoEm`. Após gravar resultado, limpar o progresso e navegar para `resultado.html?versao=3`.
- Preservar navegação, seleção por teclado, acessibilidade, layout e compatibilidade com `resultado-v3.js` e `persona-historico.js`.
- Acesso explícito a perfil salvo usa `resultado.html?versao=<n>&origem=salvo`, sem substituir um perfil ausente por dados temporários. A conclusão do questionário, a visualização de QR importado e a navegação genérica mantêm a prioridade anterior.

## Armazenamento e compatibilidade

| Chave | Área | Finalidade |
| --- | --- | --- |
| `persona_progresso_v3` | sessionStorage | Tentativa em andamento. |
| `persona_resultado_v1`, `persona_resultado_v2`, `persona_resultado_v3` | sessionStorage | Resultados temporários históricos e atuais. |
| `persona_perfil_salvo_v1`, `persona_perfil_salvo_v3` | localStorage | Perfil principal salvo voluntariamente; a primeira chave também contém formato 2. |
| `persona_historico_v1` | localStorage | Histórico de explorações, envelope `formato: 1` com registros. |
| `persona_backup_historico_<timestamp>` | localStorage | Cópia de segurança antes de remover registros inválidos. |

Perfis principais incluem `formato`, `version`, `totalPerguntas`, `scores`, `salvoEm`, identificador de exploração quando disponível e revisão quando conhecida. Registros do histórico incluem `id`, `versao`, `totalPerguntas`, `pontuacoes`, `salvoEm` e revisão opcional. Os formatos 1 (20 questões), 2 e 3 (30 questões) permanecem reconhecidos; revisão explícita só é aceita em registros da versão 3.

O QR transporta JSON codificado em Base64 URL-safe no fragmento `#persona-transfer=`, com campos `i` (ID), `v` (versão), `t` (data), `p` (pontuações na ordem social, cognitiva, decisória, organizacional e comportamental) e `r` (revisão opcional). Não é criptografia nem assinatura. A importação depende de confirmação e preserva o perfil principal; o histórico trata duplicatas e conflitos de ID. Não inferir a revisão atual quando o registro não a informa.

## Cobertura de regressão

1. Trinta itens com IDs únicos, cinco dimensões, seis itens por dimensão e três inversões por dimensão.
2. Todas as respostas 3 devem produzir pontuação 50 em cada dimensão.
3. Todas as respostas 5: dimensões com três itens diretos e três invertidos devem produzir 50.
4. Todas as respostas 1: dimensões com três itens diretos e três invertidos devem produzir 50.
5. Inversão de resposta: 1↔5 e 2↔4; 3 permanece 3.
6. Recuperação de tentativa válida preserva respostas, ordem e posição atual.
7. Tentativa incompatível ou corrompida não deve ser sobrescrita automaticamente.
8. Conclusão grava o formato esperado do resultado e limpa o progresso: verificação manual de integração.

Os casos 1–7 possuem cobertura automatizada em `tests/quiz.test.cjs` e `tests/quiz-progresso.test.cjs`. A suíte também cobre navegação, falhas de inicialização, armazenamento, histórico, exclusão, transferência, compartilhamento, cache e revisões. O fluxo completo de conclusão no navegador permanece sujeito a regressão manual; não há teste E2E de navegador. Ver [arquitetura e testes](arquitetura-questionario.md).

## Sequência segura de manutenção

1. Identificar o contrato afetado e preservar os formatos anteriores.
2. Separar mudanças estruturais de mudanças metodológicas; não alterar a revisão apenas por refatoração.
3. Executar os testes existentes e acrescentar casos pertinentes antes de integrar.
4. Conferir a ordem de carregamento, cache e fluxos manuais, incluindo registros históricos.

> Regra: não mudar conteúdo, IDs, revisões ou algoritmo durante uma refatoração estrutural. Mudanças metodológicas devem ser tratadas separadamente.
