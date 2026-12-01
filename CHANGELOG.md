# Histórico de alterações — Persona

Mudanças relevantes para quem utiliza o software, organizadas por lançamento. Para decisões técnicas, refatorações e evidências de auditoria, consulte o [histórico de desenvolvimento](docs/historico-desenvolvimento.md). Melhorias ainda não implementadas ficam no [roadmap](docs/roadmap.md).

## [Não lançado]

- Reorganizada a documentação do repositório para facilitar a consulta. Nenhuma mudança funcional.

## [1.0.0] — 2026-11-30 (data local de Fortaleza)

[Primeiro lançamento oficial](https://github.com/KingLXYZ/Persona/releases/tag/v1.0.0).

### Adicionado

- Questionário de 30 perguntas em cinco dimensões próprias, com retomada da tentativa na mesma sessão.
- Resultados exploratórios de 0 a 100, interpretações contextualizadas e perfil de demonstração.
- Salvamento opcional, histórico em Minha Jornada e transferência voluntária por QR Code.
- Cartões PNG completos e resumidos, com download e compartilhamento nativo quando disponível.
- Controles de privacidade, exclusão seletiva e exclusão dos dados locais conhecidos pelo aplicativo.
- Metodologia pública e formulário opcional de feedback.

### Melhorado

- Navegação interna responsiva na metodologia e nos resultados.
- Acessibilidade: foco visível, atalhos para o conteúdo, operação por teclado, contraste, legibilidade, mensagens acessíveis e controle de animação.
- Carregamento de fontes locais otimizado e prévia de compartilhamento com descrição alternativa.
- Linguagem pública mais clara sobre as explorações, o salvamento e os limites de interpretação.

### Corrigido

- Acesso explícito ao perfil salvo sem substituição por resultado temporário de outra exploração.
- Preservação de pontuações históricas sem aplicação automática de interpretações incompatíveis.
- Mensagens de erro quando módulos essenciais ou armazenamento de sessão estão indisponíveis.
- Recuperação de registros inválidos do histórico mediante confirmação e tentativa de cópia de segurança.

### Segurança e privacidade

- Processamento local das respostas e salvamento voluntário.
- Restrições de carregamento de recursos e endurecimento da integração contínua.
- Informações sobre armazenamento, transferência por QR Code e formulário externo.

Consulte as [notas da versão](RELEASE_NOTES.md) para evidências de qualidade e a [metodologia pública](https://kinglxyz.github.io/Persona/metodologia.html#limites) para os limites de interpretação.

## Convenções

Registrar funcionalidades, mudanças, correções, remoções e melhorias de segurança relevantes por versão. Não atribuir versões retroativamente a commits de desenvolvimento. O versionamento do software é independente da revisão metodológica, dos formatos de armazenamento e dos parâmetros de cache.
