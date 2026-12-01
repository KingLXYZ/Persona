# PERSONA

**Versão do software: 1.0.0** · [Notas da versão](RELEASE_NOTES.md)

Ferramenta **experimental** de autoconhecimento publicada no GitHub Pages. Não é um teste psicológico validado. Consulte a [metodologia e os limites de interpretação](https://kinglxyz.github.io/Persona/metodologia.html#limites).

**Acesse:** [Persona no GitHub Pages](https://kinglxyz.github.io/Persona/).

## Funcionalidades

- Questionário de 30 afirmações em cinco dimensões próprias: social, cognitiva, decisória, organizacional e comportamental. Respostas de 1 a 5, uma questão por vez, com retomada do progresso na mesma sessão.
- Resultados exploratórios, perfil de demonstração e salvamento opcional de explorações; preservação de registros anteriores com avisos de compatibilidade.
- Minha Jornada: consulta, recuperação de registros inválidos com cópia de segurança, exclusão seletiva e transferência voluntária por QR Code.
- Cartões PNG gerados localmente, nos formatos completo e resumido; compartilhamento nativo quando suportado, com alternativa de download.
- Metodologia pública, recursos de acessibilidade e formulário externo de feedback.

## Tecnologias e estrutura

Site estático em HTML, CSS e JavaScript clássico, sem servidor de aplicação próprio, cadastro, banco de dados remoto ou etapa de build obrigatória. Fontes locais com licenças em [fonts/](fonts/README.md); biblioteca QR local com licença MIT no cabeçalho de `persona-qr-lib.js`.

| Arquivo ou grupo | Responsabilidade |
| --- | --- |
| `index.html`, `script.js`, `home-dimensoes.js`, `home.css` | Home, perfil salvo, movimento e cartões de dimensões. |
| `quiz.html`, `quiz.css`, `quiz-*.js` | Questionário, banco de itens, cálculo, persistência, interface e controle. |
| `resultado.html`, `resultado.css`, `resultado-v3.js` | Interpretação, exibição, salvamento e controles dos resultados. |
| `minha-jornada.html`, `minha-jornada.css`, `minha-jornada.js` | Histórico, consulta, exclusão e recuperação. |
| `metodologia.html`, `metodologia.css` | Fundamentação, limites e privacidade. |
| `persona-revisoes.js` | Revisão metodológica global compartilhada. |
| `persona-historico.js`, `persona-qr.js`, `persona-qr-lib.js`, `persona-qr.css` | Persistência local e transferência de perfis. |
| `persona-compartilhamento.js` | Geração e exportação local de cartões. |
| `style.css`, `fonts.css`, `persona-interface.css`, `persona-interface.js` | Identidade visual, fontes e interface compartilhada. |
| `tests/`, `.github/workflows/testes.yml` | Testes Node.js e integração contínua. |
| `docs/`, `CHANGELOG.md` | Documentação e histórico de mudanças. |

Inventário em 30/11/2026, durante a auditoria final: cinco páginas HTML, oito folhas CSS, 14 módulos JavaScript próprios e uma biblioteca JavaScript de terceiros; 11 arquivos de testes.

## Executar localmente

Clone ou baixe o repositório e execute na raiz com Python 3 instalado:

```sh
python -m http.server 8000
```

Abra `http://localhost:8000/` no navegador. Use um servidor local em vez de abrir os HTML por `file://`, pois políticas de segurança e armazenamento podem se comportar de modo diferente. O armazenamento do ambiente local é separado do site publicado. O compartilhamento nativo e a transferência entre dispositivos dependem do navegador e do endereço acessível ao destinatário.

## Dados e privacidade

As respostas são processadas no navegador. Durante o preenchimento, o `sessionStorage` guarda temporariamente as respostas individuais, a ordem das perguntas, a posição atual e metadados técnicos de revisão para permitir retomar a tentativa. Ao concluir o questionário, esse progresso é removido, e as cinco pontuações permanecem temporariamente na sessão para exibir o resultado. Os dados de sessão normalmente deixam de estar disponíveis quando a sessão da aba termina, mas o comportamento de restauração varia conforme o navegador. Salvar um perfil no `localStorage` é opcional e não inclui as respostas individuais. Em **Minha jornada → Apagar todos os dados deste navegador**, o visitante pode apagar os dados do PERSONA conhecidos pelo aplicativo (perfil principal, histórico e resultados temporários). Isso não remove cópias em outros dispositivos.

A transferência por QR Code codifica ID do registro, versão, data, cinco pontuações e revisão metodológica (quando conhecida) no fragmento de um link; **não há criptografia ou verificação criptográfica de autenticidade**. Links e imagens de QR devem ser compartilhados apenas de forma privada. A importação exige confirmação explícita e registra a exploração no histórico sem substituir automaticamente o perfil principal. Cartões exportados também contêm informações do resultado: compartilhe-os conscientemente. O formulário de feedback é hospedado pelo Google Forms e está sujeito às políticas do serviço externo.

Projetos sob a mesma origem `kinglxyz.github.io` podem compartilhar o armazenamento local do navegador. Não armazene senhas nem segredos no localStorage.

## Segurança técnica

As cinco páginas principais usam Content Security Policy (CSP) declarada via meta-tag, restringindo scripts ao próprio site. Scripts HTML internos foram separados em `home-dimensoes.js` e `minha-jornada.js`. As páginas principais carregam estilos e fontes locais; a política atual restringe `style-src` e `font-src` a `'self'`. Mudanças nas políticas devem ser conferidas diretamente nas meta-tags das páginas. O navegador recebe `referrer=no-referrer` nas páginas principais.

A CSP declarada como meta-tag tem limitações: por exemplo, a proteção `frame-ancestors` exige cabeçalhos HTTP, que não são controlados diretamente por arquivos HTML estáticos do GitHub Pages.

## Histórico de alterações

As mudanças relevantes do projeto e as convenções para futuros lançamentos estão registradas em [`CHANGELOG.md`](CHANGELOG.md). O histórico anterior ao versionamento formal não recebeu números de versão retroativos. A versão 1.0.0 inaugura o versionamento formal do software; a data de publicação consta na GitHub Release correspondente.

## Arquitetura e testes automatizados

A organização dos módulos do questionário, a ordem de carregamento, os contratos de compatibilidade e o procedimento de manutenção estão descritos em [`docs/arquitetura-questionario.md`](docs/arquitetura-questionario.md).

Com Node.js instalado, execute na raiz do repositório:

```powershell
node --test tests/*.test.cjs
```

A suíte abrange perguntas, pontuação, progresso, navegação, inicialização, armazenamento de resultados, recuperação do histórico, exclusão seletiva, QR Code, compartilhamento, cache e revisões. Em 30/11/2026, a execução [nº 112](https://github.com/KingLXYZ/Persona/actions/runs/46534948443) aprovou 54 testes (0 falhas) no Pull Request #7, incluindo quatro novos casos sobre a distinção entre perfil salvo e resultado temporário. O mantenedor confirmou dez verificações manuais dessa correção após a integração à `main`. O GitHub Actions utiliza Node.js 22, verifica a sintaxe dos arquivos JavaScript e executa a suíte em pushes para main, pull requests e acionamentos manuais. Os testes de navegação extraem funções do controlador e podem precisar de atualização se essas funções forem movidas. Ainda não existe teste automatizado de ponta a ponta para a interface no navegador.

## Testes manuais recomendados antes da publicação

1. Na página inicial, clicar nos cinco cartões, testar botões e links.
2. Responder às 30 perguntas, abrir resultado e salvar perfil.
3. Abrir Minha jornada, gerar QR, importar no celular e confirmar que uma segunda importação não cria duplicata.
4. Verificar o botão de exclusão completa **após preservar cópias dos perfis que deseja manter**; conferir ausência de dados em resultados e histórico.
5. Examinar no navegador o Console e a aba Network para bloqueios CSP ou recursos inesperados, em celular e computador.

Scripts antigos não referenciados foram retirados em etapas anteriores; o histórico Git preserva esses conteúdos. Os testes automatizados atuais ficam na pasta `tests/`.

## Acessibilidade

O registro da auditoria interna, das evidências e das limitações está em [`docs/acessibilidade.md`](docs/acessibilidade.md). A correção 08 e a etapa 6 da auditoria final somaram 190 verificações manuais aprovadas pelo mantenedor, incluindo regressões. Nas execuções Lighthouse apresentadas pelo mantenedor, as cinco páginas obtiveram 100/100 em acessibilidade, boas práticas e SEO; o desempenho variou de 94 a 100 (média descritiva de 96,4). Oito verificações de responsividade também foram confirmadas. Esses resultados não constituem declaração formal de conformidade WCAG, medição de campo ou garantia de desempenho em todos os dispositivos. As condições e limitações estão registradas no [histórico de desenvolvimento](docs/historico-desenvolvimento.md).

## Documentos complementares

- [Histórico de desenvolvimento e auditorias](docs/historico-desenvolvimento.md).
- [Roadmap de manutenção](docs/roadmap.md).

- [Referência técnica e contratos do questionário](docs/referencia-questionario.md).
- [Auditoria metodológica — registro histórico](docs/auditoria-metodologica.md).
- [Plano histórico de integração e compartilhamento](docs/plano-integracao-questionario-compartilhamento.md).

Os números de revisão metodológica, formatos de armazenamento e parâmetros de cache são internos; não equivalem à versão pública do produto. Antes de publicar, incrementar `?v=` dos recursos alterados em todas as páginas que os referenciam e conferir os testes. Mudanças apenas em Markdown não exigem incremento de cache.
