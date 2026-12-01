# Arquivo histórico do desenvolvimento

Registro preservado do CHANGELOG anterior à revisão documental pós-lançamento. Os títulos, datas, decisões, resultados e ressalvas abaixo descrevem o contexto de cada etapa, não necessariamente o estado atual do projeto. Apenas o caminho relativo para a documentação de acessibilidade foi adaptado à nova localização. [Original no commit 979cbfa](https://github.com/KingLXYZ/Persona/blob/979cbfadc967ffa9218413fe2dea1b347ac0a2a6/CHANGELOG.md).

---

# Histórico de alterações — Persona

Este arquivo registra mudanças relevantes no código e no comportamento do Persona. O projeto é **experimental**; os resultados do questionário não constituem diagnóstico nem avaliação psicométrica validada.

O histórico abaixo foi reconstruído a partir de alterações verificáveis no repositório. **Ainda não atribuímos números de lançamento retroativamente.** As datas correspondem aos commits no GitHub (UTC), não necessariamente a lançamentos públicos separados.

O versionamento dos lançamentos do site será independente da revisão metodológica do questionário, das chaves de armazenamento e dos parâmetros `?v=` usados para atualização de cache.

## [Não lançado]

Reservado para alterações futuras ainda não incluídas em um lançamento identificado.

### Encerramento do desenvolvimento inicial — 2026-11-30 (data local, Fortaleza)

- Primeiro lançamento oficial confirmado pelo responsável na interface do GitHub: [PERSONA 1.0.0](https://github.com/KingLXYZ/Persona/releases/tag/v1.0.0), tag `v1.0.0`, identificada como Latest, associada ao commit `19578798649d7b262a9f417dd53cbd1568e66683`. A preparação e as verificações finais do lançamento ocorreram na virada de 30/11 para 01/12/2026 em UTC.
- Confirmados 54 testes automatizados aprovados, sem falhas ou ignorados, na [execução nº 123](https://github.com/KingLXYZ/Persona/actions/runs/46542027263), e publicação nº 315 do GitHub Pages bem-sucedida no mesmo commit.
- Cinco verificações pós-lançamento aprovadas conforme relato do responsável: Home, conclusão de exploração, resultados e histórico, arquivos ZIP/TAR.GZ da release e identificação da versão no README.
- Encerrado o ciclo inicial de desenvolvimento. Nenhuma mudança funcional e nenhuma alteração da tag ou do artefato lançado; permanecem as limitações documentadas e as melhorias opcionais adiadas. A formatação Markdown das notas da release pode ser aprimorada separadamente, sem mudança do software.

## [1.0.0] — Preparação em 2026-11-30

Primeira versão estável do software, com instrumento experimental. Inclui o conjunto funcional desenvolvido antes do versionamento formal e as correções e auditorias registradas abaixo. A data efetiva de publicação é registrada na GitHub Release `v1.0.0`. Consulte [RELEASE_NOTES.md](RELEASE_NOTES.md) para funcionalidades, evidências e limitações.

### 2026-11-30 — Auditoria final: bateria de testes e encerramento (etapa 8)

- Confirmados 54 testes automatizados aprovados (0 falhas, 0 ignorados) na execução nº 120 do GitHub Actions e publicação nº 313 do GitHub Pages concluída com sucesso, ambos no commit `0d6f06b48d9dbcecf1f7f9676a5d132fabde3512`. Branch `main` protegida e sem pull requests abertos no momento da verificação.
- Confirmadas pelo responsável 30 verificações manuais finais: experiência de novo visitante (6), questionário, pontuação e resultados (7), persistência, histórico e transferência (6), tratamento de falhas e privacidade (6), integridade técnica e publicação (5).
- Encerradas as oito etapas da auditoria final e as 19 correções previstas como necessárias. Melhorias opcionais 20 e 21 permanecem adiadas por decisão do responsável. Nenhuma alteração funcional nesta etapa.
- Parecer interno favorável à preparação do primeiro lançamento formal do Persona como ferramenta experimental de autorreflexão. Permanecem as limitações científicas, de acessibilidade, segurança, cobertura de testes e dependências externas já documentadas. Não constitui validação psicométrica, certificação de conformidade ou garantia de ausência de falhas. A identificação da versão pública e a criação da tag/release serão tratadas separadamente.

### 2026-11-30 — Auditoria final: documentação e metodologia (etapa 7)

- Conferidas a estrutura de 30 itens, a distribuição de três itens diretos e três invertidos por dimensão, a fórmula de pontuação, as faixas interpretativas e as limitações científicas descritas na metodologia pública. O instrumento permanece experimental, sem validação psicométrica.
- Atualizados README e arquitetura com os 54 testes aprovados no Pull Request #7, o contrato de navegação dos perfis salvos e os registros pertinentes da auditoria final. Complementada a seção de privacidade da metodologia com informações sobre o formulário externo de feedback.
- Nenhuma alteração nas perguntas, cálculos, interpretações, scripts, estilos ou versões de cache.
- Aprovados 54 testes automatizados na execução nº 118 (Pull Request #8) e seis verificações documentais e de publicação confirmadas pelo responsável após integração à `main`. Etapa 7 encerrada.

### 2026-11-30 — Auditoria final: acessibilidade (etapa 6)

- Inspeção dos recursos de acessibilidade das cinco páginas e cálculo amostral de seis combinações de contraste, todas acima dos mínimos de referência aplicáveis.
- Confirmadas pelo responsável 12 verificações finais (A11Y-F01 a A11Y-F12), totalizando 190 verificações manuais aprovadas junto às 178 da correção 08, incluindo regressões. Registradas as pontuações Lighthouse de 100/100 em acessibilidade nas cinco páginas.
- Complementado `docs/acessibilidade.md`, preservando a matriz de evidências e suas limitações. Nenhuma alteração funcional necessária; não constitui certificação WCAG. Etapa 6 encerrada.

### 2026-11-30 — Auditoria final: desempenho e responsividade (etapa 5)

- Inspeção estática dos recursos, carregamento deferido de scripts, fontes WOFF2 locais, cache, animações e regras responsivas. Nenhuma alteração funcional necessária.
- Medições Lighthouse apresentadas pelo responsável: Home 100/100/100/100; Questionário 95/100/100/100; Resultados 94/100/100/100; Metodologia 99/100/100/100; Minha Jornada 94/100/100/100 (desempenho, acessibilidade, boas práticas e SEO, respectivamente). A primeira medição da Home com aviso de interferência de extensões foi substituída pela execução sem extensões. Média descritiva de desempenho: 96,4; demais categorias: 100. As capturas não incluem métricas individuais nem confirmam o modo Mobile/Desktop de todas as execuções; não constituem certificação WCAG nem medição de campo.
- Oito verificações de responsividade confirmadas pelo responsável, incluindo larguras de 320, 390, 768, 1024, 1366 e 1920 px, orientação horizontal em celular e adaptação da prévia de compartilhamento e diálogo QR. Etapa 5 encerrada.

### 2026-11-30 — Auditoria final: acesso explícito ao perfil salvo

- Diferenciado o acesso ao perfil salvo (Home e links entre perfis salvos) da consulta de resultados temporários. O parâmetro interno `origem=salvo` impede a substituição por outra exploração da mesma versão, inclusive quando o perfil solicitado não está disponível. Conclusão do questionário, QR e navegação genérica mantêm a prioridade anterior.
- Atualizado cache de `script.js` e `resultado-v3.js`; acrescentados quatro testes de regressão e documentado o contrato de navegação.
- Aprovados 54 testes automatizados no Pull Request #7 e dez testes de regressão confirmados pelo responsável após a integração à `main`, incluindo distinção entre perfil salvo e resultado temporário, histórico, QR Code, compartilhamento, GitHub Actions e GitHub Pages. Correção encerrada; etapa 4 da auditoria final concluída.

### 2026-11-30 — Avaliação das melhorias opcionais (20 e 21)

- Adiada a modularização de `resultado-v3.js` (20): benefício de manutenção futura reconhecido, sem necessidade imediata que justifique uma refatoração ampla antes do lançamento.
- Adiada a centralização ampla das validações (21): as regras de pontuação são semelhantes, mas os contratos de datas, identificadores, revisões e formatos históricos têm diferenças que exigem cautela. A auditoria final deverá investigar essas diferenças e indicar correções pontuais se houver problemas concretos.
- Decisões de adiamento aprovadas pelo responsável. Nenhuma alteração funcional realizada nesta avaliação.

### 2026-11-30 — Atualização da documentação técnica (correção 19)

- Atualizados README, arquitetura e referência do questionário, com inventário de arquivos, dependências, revisão global, contratos de armazenamento, QR Code, execução local e cobertura de 50 testes automatizados.
- Complementada a documentação de acessibilidade sem alterar as evidências da correção 08; identificado o plano de integração como registro histórico. Preservada a auditoria metodológica original. Alterações exclusivamente documentais.
- Aprovados 50 testes automatizados no Pull Request #6 e oito verificações de documentação e regressão confirmadas pelo responsável após a integração à `main`, incluindo GitHub Actions e GitHub Pages. Correção 19 encerrada.

### 2026-11-30 — Identificadores de revisão (correção 18)

- Centralizada a revisão global do instrumento (2) em `persona-revisoes.js`, compartilhada pelo questionário, resultados e Minha Jornada. Preservadas as 30 revisões individuais, formatos históricos, chaves de armazenamento e transferência por QR Code.
- Tratada a indisponibilidade do módulo: questionário e interpretação dos resultados interrompidos com aviso; histórico mantém pontuações e controles de privacidade, sem classificar registros como atuais. Cache atualizado e testes de regressão ampliados.
- Aprovados 50 testes automatizados no Pull Request #5 e doze testes de regressão confirmados pelo responsável após a integração à `main`, incluindo compatibilidade histórica, recuperação do progresso, transferência por QR Code, GitHub Actions e GitHub Pages. Correção 18 encerrada.

### 2026-11-30 — Separação de estilos estáticos (correção 17)

- Transferidas 36 atribuições fixas de estilo de `script.js` e `resultado-v3.js` para as folhas `home.css` e `resultado.css`, mantendo valores, estados, regras responsivas e estrutura de interação.
- Preservadas as três larguras dinâmicas dos indicadores e da barra de progresso, assim como a geração local de cartões e a biblioteca de QR Code. Cache atualizado na Home e nos resultados.
- Aprovados 44 testes automatizados no Pull Request #4 e doze testes de regressão confirmados pelo responsável após a integração à `main`, incluindo compartilhamento, responsividade, estilos dinâmicos, GitHub Actions e GitHub Pages. Correção 17 encerrada.

### 2026-11-30 — Padronização da formatação (correção 16)

- Ajustada a indentação de dois arquivos HTML, cinco folhas de estilo e dois módulos JavaScript próprios, preservando o conteúdo de cada linha e a ordem das regras. Removidos espaços finais no questionário; biblioteca externa de QR Code preservada.
- Atualizados os parâmetros de cache dos sete arquivos CSS/JS alterados nas cinco páginas. Ajustado o teste de exclusão de dados para localizar as declarações independentemente da indentação, mantendo todas as verificações originais.
- Aprovados 44 testes automatizados no Pull Request #3 e doze testes de regressão confirmados pelo responsável após a integração à `main`, incluindo GitHub Actions e GitHub Pages. Correção 16 encerrada.

### 2026-11-29 — Variáveis de cores (correção 15)

- Centralizadas cores funcionais recorrentes e vinculados os acentos locais da Home às variáveis globais, sem alterar os valores cromáticos.
- Preservados fallbacks, gradientes específicos e cores de geração de QR Code. Cache atualizado nas cinco páginas; doze testes de regressão aprovados pelo responsável, incluindo aparência, acessibilidade, QR Code, GitHub Actions e GitHub Pages. Correção 15 encerrada.

### 2026-11-29 — Navegação dos resultados (melhoria 14.2)

- Links numerados e grade responsiva alinhados ao estilo da metodologia; mantidos modo compacto, seção atual e ocultação de links indisponíveis.
- Cache atualizado; doze testes de regressão aprovados pelo responsável, incluindo resultados históricos, navegação responsiva, foco, GitHub Actions e GitHub Pages. Melhoria 14.2 encerrada.

### 2026-11-29 — Navegação da metodologia (melhoria 14.1)

- Navegação interna redesenhada com seis links numerados, grade responsiva, área de toque mínima de 44 px e estados de foco e hover.
- Mantidos os destinos originais e as variáveis de cores existentes; elementos decorativos ocultos de leitores de tela. Cache atualizado; dez testes aprovados pelo responsável e aparência mobile conferida por captura de tela. Melhoria 14.1 encerrada.

### 2026-11-29 — Revisão de redundâncias CSS (correção 14)

- Removidos 12 blocos associados a quatro classes sem referências textuais no HTML e JavaScript atuais.
- Consolidadas regras da navegação rápida dos resultados e removida declaração mobile redundante de `flex-wrap`; alternativas `vh`/`svh` preservadas.
- Cache dos estilos alterados incrementado. Doze testes de regressão aprovados pelo responsável, incluindo navegação rápida, responsividade, QR Code, GitHub Actions e GitHub Pages. Correção 14 encerrada.

### 2026-11-29 — Imagem de compartilhamento (correção 13)

- PNG original de 1200 × 630 pixels preservado: teste de recompressão sem perdas com Pillow não reduziu os 683.350 bytes.
- Adicionado `twitter:image:alt`, consistente com o texto alternativo Open Graph. URL e imagem mantidas; cinco verificações finais aprovadas pelo responsável (página inicial, prévia no WhatsApp, título e descrição, GitHub Actions e GitHub Pages). Correção 13 encerrada.

### 2026-11-29 — Otimização das fontes locais (correção 12)

- Fontes variáveis DM Sans e Manrope convertidas para WOFF2, preservando famílias, intervalos declarados, licenças e `font-display: swap`.
- Tamanho total dos arquivos reduzido de 404.864 para 142.608 bytes (64,8%). TTF originais removidos da árvore atual após validação; licenças preservadas.
- Referências locais atualizadas e cache de `fonts.css` incrementado nas cinco páginas. Dez verificações finais aprovadas pelo responsável, incluindo tipografia, dispositivos móveis, carregamento WOFF2, testes automatizados e publicação. Precarregamento não implementado por falta de medição que justifique sua necessidade. Correção 12 encerrada.

### 2026-11-29 — Segurança do GitHub Actions (correção 11)

- Workflow de testes com `contents: read`, credenciais Git não persistidas, limite de cinco minutos e Actions oficiais fixadas por SHA completo.
- Configurações administrativas ajustadas pelo responsável: Actions oficiais e do proprietário, exigência de SHA completo e aprovação de colaboradores externos; mantidas permissões padrão de leitura e criação/aprovação automática de pull requests desativada.
- Cinco verificações funcionais aprovadas; execuções #79 a #82 bem-sucedidas. Validação final aprovada após as restrições administrativas: testes #84 (7 s) e publicação GitHub Pages #284 (40 s). Correção 11 encerrada.

### 2026-11-29 — Encerramento da correção 10 (conteúdo horizontal)

- Revisados oito arquivos CSS e consideradas as verificações anteriores de responsividade, zoom e transbordamento da correção 08.
- Validação visual no celular aprovada pelo responsável pelo projeto. Nenhuma nova falha identificada; sem alterações no código funcional.

### 2026-11-28 — Padronização da terminologia pública (correção 09)

- Padronizados os termos perguntas, exploração, perfil e salvamento, com avisos metodológicos consistentes e linguagem mais clara sobre aplicações anteriores.
- Preservados os identificadores técnicos, regras de pontuação e armazenamento. Validação manual concluída: nove verificações aprovadas pelo responsável pelo projeto, incluindo a execução do GitHub Actions. Correção 09 encerrada.

### 2026-11-28 — Encerramento da correção 08 (acessibilidade)

- Atalho para conteúdo principal, foco visível, nomes acessíveis e mensagens de erro revisados.
- Contraste, tipografia, reflow, alvos interativos e controle de pausa da órbita aprimorados.
- Testes de inicialização atualizados para simular atributos DOM.
- 178 testes manuais contabilizados e aprovados conforme relato do responsável, além de verificações complementares e GitHub Actions aprovado.
- Matriz de evidências e limitações em [docs/acessibilidade.md](acessibilidade.md). Sem declaração formal de conformidade WCAG.

### 2026-11-22 — Compartilhamento, compatibilidade histórica e validação

**Adicionado**
- Cartões de compartilhamento do perfil em PNG, nos formatos completo (cinco dimensões) e resumido (duas dimensões), com identidade visual do Persona.
- Opções de baixar a imagem e compartilhar pelo recurso nativo do dispositivo, quando disponível.
- Testes automatizados do gerador de cartões, incluindo formatos, validação de pontuações e exportação PNG.
- Fluxo de integração contínua em `.github/workflows/testes.yml`, com verificação de sintaxe JavaScript e execução da suíte de testes a cada envio à branch principal.

**Corrigido**
- Proteção da interpretação de resultados de revisões anteriores ou não identificadas: pontuações históricas são preservadas sem receber automaticamente as leituras do questionário atual.
- Avisos na área Minha Jornada sobre a comparabilidade limitada entre aplicações anteriores e atuais.
- Parâmetros de cache dos scripts alterados, para facilitar a atualização do navegador.

**Validado**
- Testes manuais relatados no navegador: início do questionário em 1/30, recuperação de progresso, conclusão das 30 perguntas e exibição das cinco pontuações, visualização e download dos dois cartões, e salvamento em Minha Jornada.
- GitHub Actions: execução [45063339524](https://github.com/KingLXYZ/Persona/actions/runs/45063339524) concluída com sucesso, incluindo verificação de sintaxe e suíte automatizada.

**Limitações conhecidas da validação**
- Os testes manuais acima cobrem os fluxos relatados, não todos os navegadores ou dispositivos.
- Ainda não foram verificados manualmente todos os cenários de registros legados, armazenamento indisponível e cancelamento do compartilhamento nativo.
- A conclusão dos testes não equivale à validação psicométrica do questionário, que continua experimental.

## Histórico anterior ao versionamento formal

### 2026-11-21 — Confiabilidade, recuperação de dados e manutenção

**Adicionado**
- Testes de inicialização para módulos auxiliares ausentes e armazenamento de sessão bloqueado.
- Recuperação explícita de registros inválidos no histórico, com confirmação e tentativa de cópia de segurança do conteúdo original antes de alterá-lo.
- Testes de recuperação de histórico, incluindo dados ilegíveis e falha ao criar backup.

**Corrigido**
- Exibição de mensagem quando módulos essenciais do questionário não carregam, em vez de manter o estado de carregamento.
- Tratamento de erro quando o navegador bloqueia o acesso inicial ao `sessionStorage`.
- Aviso de registros inválidos em Minha jornada, inclusive quando não há nenhum registro válido.
- Texto da Metodologia sobre fontes: os arquivos de fonte são hospedados no próprio site.

**Alterado**
- Remoção da função vazia de estilos do QR Code e de seletores antigos `aria-pressed` do CSS do questionário.
- Atualização dos parâmetros de cache dos recursos modificados.

### 2026-11-20 — Organização modular e testes do questionário

**Adicionado**
- Documentação dos contratos do questionário, da arquitetura e das verificações de manutenção.
- Testes de estrutura das perguntas, pontuação, persistência e navegação.
- Arquivos dedicados para perguntas (`quiz-perguntas.js`), pontuação (`quiz-pontuacao.js`), progresso (`quiz-progresso.js`) e interface (`quiz-interface.js`).

**Alterado**
- `quiz-v3.js` passou a coordenar os módulos, preservando as regras de pontuação, os identificadores das perguntas e o fluxo principal do questionário.
- Fontes DM Sans e Manrope passaram a ser carregadas localmente nas páginas principais.

## Convenções para as próximas atualizações

- **Adicionado:** funcionalidades e capacidades novas.
- **Alterado:** mudanças no comportamento ou na organização existente.
- **Corrigido:** defeitos resolvidos.
- **Removido:** funcionalidades ou código retirados.
- **Segurança:** alterações relevantes à proteção de dados e à segurança técnica, quando aplicável.

Para cada lançamento formal, registrar a versão, a data e apenas as mudanças relevantes para aquele lançamento. Preferir links para commits ou tags quando existirem. Não tratar cada commit como um lançamento.

Mudanças metodológicas nas perguntas, na interpretação ou na pontuação devem ser destacadas separadamente, com atenção à compatibilidade dos resultados antigos. O número de versão do software não substitui a identificação da revisão do instrumento.
