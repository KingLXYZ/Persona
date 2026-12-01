# Arquitetura interna do questionário Persona

Documentação técnica da estrutura atual do questionário experimental de 30 perguntas. Para os limites do instrumento, consultar a [metodologia pública](https://kinglxyz.github.io/Persona/metodologia.html#limites).

## Mapa dos arquivos

| Arquivo | Responsabilidade |
| --- | --- |
| `quiz.html` | Estrutura HTML, elementos acessíveis e carregamento dos scripts. |
| `quiz-perguntas.js` | Dados das 30 perguntas, dimensões e alternativas; publica `window.PersonaQuizDados`. |
| `quiz-pontuacao.js` | Calcula as pontuações das dimensões; publica `window.PersonaQuizPontuacao`. |
| `quiz-progresso.js` | Salva, recupera e verifica compatibilidade da tentativa na sessão; publica `window.PersonaQuizProgresso`. |
| `quiz-interface.js` | Atualiza barra de progresso, seleção visual e atributos de acessibilidade; publica `window.PersonaQuizInterface`. |
| `persona-revisoes.js` | Publica `window.PersonaRevisoes.instrumentoAtual` (atualmente 2), objeto congelado; compartilhado pelo questionário, resultados e Minha Jornada. |
| `quiz-v3.js` | Controlador principal: valida perguntas, sorteia ordem, apresenta questões, trata eventos, navegação, reinício e conclusão. O sufixo v3 é técnico/interno. |
| `resultado-v3.js` | Lê e apresenta resultados; preserva compatibilidade com formatos anteriores. |
| `persona-historico.js` | Valida, consulta, adiciona, recupera e exclui registros do histórico local. |
| `minha-jornada.js` | Apresenta histórico, avisos de revisão e controles de privacidade. |
| `persona-qr.js` | Codifica e valida transferências; depende da biblioteca QR local e do histórico para importação. |
| `persona-compartilhamento.js` | Gera cartões PNG e oferece download e compartilhamento. |
| `tests/quiz.test.cjs` | Testes de estrutura e pontuação. |
| `tests/quiz-progresso.test.cjs` | Testes de salvamento, restauração e incompatibilidade. |
| `tests/quiz-navegacao.test.cjs` | Testes de sorteio, ordem e identificação de perguntas pendentes. |

## Ordem de carregamento

Em `quiz.html`, os scripts do questionário usam `defer` nesta ordem:

1. `quiz-perguntas.js`
2. `quiz-pontuacao.js`
3. `quiz-progresso.js`
4. `quiz-interface.js`
5. `persona-revisoes.js`
6. `quiz-v3.js`

O controlador depende dos cinco módulos anteriores. `persona-interface.js` carrega depois para recursos compartilhados de interface. Os módulos disponibilizam APIs pelo objeto `window` e são scripts clássicos, **não** módulos ES com `import/export`. Não trocar a ordem ou mudar para `type="module"` sem revisar as dependências.

Em `resultado.html`, a sequência dos scripts é: `persona-historico.js`, `persona-compartilhamento.js`, `persona-revisoes.js`, `resultado-v3.js`, `persona-interface.js`.

Em `minha-jornada.html`, a sequência é: `persona-historico.js`, `persona-revisoes.js`, `minha-jornada.js`, `persona-interface.js`, `persona-qr-lib.js`, `persona-qr.js`. Todos usam `defer`.

A ausência ou invalidez da revisão global impede a inicialização do questionário e a interpretação dos resultados, com aviso explícito. Minha Jornada continua permitindo acesso aos registros e controles de privacidade, mas não classifica registros da versão 3 como atuais sem a revisão disponível.

## Fluxo resumido

1. O controlador valida as 30 perguntas e tenta recuperar o progresso da sessão.
2. Se não houver tentativa recuperada, sorteia a ordem e salva o progresso.
3. Apresenta uma pergunta por vez; a interface marca a seleção e atualiza a barra.
4. Ao responder, voltar ou avançar, o controlador atualiza o estado e solicita seu salvamento.
5. Na conclusão, o controlador solicita as pontuações, salva o resultado temporário na sessão, remove o progresso e navega para `resultado.html?versao=3`.

## Contratos de compatibilidade

- Não mudar os IDs e revisões das perguntas sem planejar migração. A revisão global é definida em `persona-revisoes.js`; as revisões individuais permanecem em `quiz-perguntas.js`. Atualmente ambas são 2, mas não são a mesma informação.
- Alterar a revisão global exige reavaliar interpretação e compatibilidade. A restauração aceita revisões globais explicitamente compatíveis e preserva tentativas incompatíveis; dentro de uma revisão global compatível, respostas de itens com revisão individual diferente precisam ser refeitas. Formatos legados sem metadados seguem verificações próprias de compatibilidade.
- Resultados da versão 3 com revisão diferente ou desconhecida mantêm pontuações e avisos, sem receber automaticamente as interpretações atuais. Formatos históricos 1 e 2 continuam reconhecidos.
- Preservar a escala de 1 a 5, os itens invertidos e a fórmula de pontuação, salvo revisão metodológica deliberada.
- `sessionStorage['persona_progresso_v3']` armazena respostas individuais, ordem, posição e metadados de revisão durante a tentativa.
- `sessionStorage['persona_resultado_v3']` armazena pontuações e metadados de conclusão para a página de resultados.
- A Home e os links explícitos entre perfis salvos usam `resultado.html?versao=<n>&origem=salvo`. Essa consulta seleciona somente o perfil salvo da versão solicitada, sem recorrer ao resultado temporário se o perfil não estiver disponível. A conclusão do questionário, a visualização de QR importado e o acesso genérico preservam a prioridade anterior.
- O sorteio **evita** dimensões iguais consecutivas quando há alternativas disponíveis; não garante alternância perfeita em todas as ordens possíveis.
- O armazenamento é por sessão do navegador; não equivale à sincronização entre dispositivos.

## Executar testes

Na pasta raiz do repositório, com Node.js instalado:

```powershell
node --test tests/*.test.cjs
```

A suíte completa contém **54 testes em 11 arquivos** na revisão de 30/11/2026. A execução [nº 112](https://github.com/KingLXYZ/Persona/actions/runs/46534948443) confirmou 54 aprovados, 0 falhas, no Pull Request #7. Os quatro casos adicionais em `tests/resultado-armazenamento.test.cjs` cobrem a prioridade do perfil salvo nas três versões, a ausência de substituição por resultados temporários, o aviso de indisponibilidade e o destino do botão da Home. Além dos testes do questionário, há cobertura de cache, inicialização, resultados, histórico, exclusão, QR, compartilhamento e dependência da revisão global. Os testes não substituem testes manuais de interface, navegação por teclado, conclusão e exibição de resultados.

## Checklist antes de publicar mudanças

1. Alterar uma responsabilidade por vez e manter um commit identificável.
2. Rodar todos os testes; corrigir falhas antes de prosseguir. O workflow usa Node.js 22 e verifica a sintaxe com `node --check`.
   Para alterações de CSS/JS, atualizar os parâmetros de cache de todas as referências e manter a CSP existente. Usar branch separada e Pull Request para mudanças funcionais, verificar CI antes da integração e confirmar o GitHub Pages após o merge.
3. Conferir no navegador seleção, Voltar/Continuar, progresso e retomada na mesma aba.
4. Concluir uma tentativa de teste e verificar a página de resultados e Minha jornada, quando aplicável.
5. Se modificar a quantidade de perguntas ou a metodologia, revisar pontuação, metadados, testes, compatibilidade, documentação e interpretação dos resultados antes de publicar.

## Limites da cobertura atual

Os testes de navegação extraem funções do controlador atual para caracterização. Se essas funções forem movidas, os testes também precisarão ser atualizados. Ainda não há teste automatizado de ponta a ponta que simule o navegador completo. Evitar refatorações apenas para reduzir linhas: cada arquivo deve ter responsabilidade clara.
