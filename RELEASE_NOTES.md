# PERSONA 1.0.0

Primeira versão estável do software, preparada em 30 de novembro de 2026 após a conclusão do desenvolvimento inicial e das oito etapas da auditoria final.

O PERSONA é uma plataforma autoral experimental de autorreflexão e autoconhecimento. Seu questionário não é um teste psicológico validado. Consulte a [metodologia pública](https://kinglxyz.github.io/Persona/metodologia.html#limites). A versão 1.0.0 identifica o software, não a revisão do instrumento.

**Acesse:** https://kinglxyz.github.io/Persona/

## Funcionalidades

- Questionário interativo de 30 perguntas em cinco dimensões próprias, com retomada de progresso na mesma sessão.
- Indicadores exploratórios de 0 a 100, interpretações contextualizadas e perfil de demonstração.
- Salvamento opcional de perfis, histórico de explorações e preservação dos registros anteriores.
- Transferência voluntária por QR Code e cartões de compartilhamento PNG completos e resumidos.
- Controle de dados locais, exclusão seletiva e exclusão geral.
- Navegação por teclado, recursos para leitores de tela, foco visível, movimento reduzido e layout responsivo.
- Metodologia pública, seis referências metodológicas e formulário externo opcional de feedback.

## Evidências de qualidade

- 19 correções necessárias concluídas e oito etapas da auditoria final encerradas.
- 54 testes automatizados aprovados, sem falhas ou testes ignorados, na [execução nº 120](https://github.com/KingLXYZ/Persona/actions/runs/46540816049).
- 30 verificações manuais finais, oito de responsividade e 190 de acessibilidade confirmadas pelo mantenedor (incluindo regressões).
- Nas cinco páginas, pontuações Lighthouse de 94 a 100 em desempenho (média descritiva 96,4) e 100 em acessibilidade, boas práticas e SEO nas execuções apresentadas. Não constituem medições de campo nem certificação.
- Base funcional auditada: `0d6f06b48d9dbcecf1f7f9676a5d132fabde3512`; encerramento documental: `dffed974bbdb9904a941da6ca62abf060fd5a026`.

## Limitações e continuidade

As limitações metodológicas estão descritas na página indicada acima. As evidências de acessibilidade não constituem declaração formal de conformidade WCAG. O projeto não possui testes automatizados de ponta a ponta no navegador nem auditoria externa exaustiva de segurança. O armazenamento depende do navegador; o QR Code não é criptografado e o Google Forms é um serviço externo. Consulte a metodologia pública, o README e a documentação interna para detalhes.

O [roadmap](docs/roadmap.md) registra possibilidades de manutenção futura. Os detalhes das decisões e auditorias estão no [histórico de desenvolvimento](docs/historico-desenvolvimento.md).

## Distribuição e versionamento

Site estático no GitHub Pages. A [GitHub Release v1.0.0](https://github.com/KingLXYZ/Persona/releases/tag/v1.0.0) foi publicada em 30/11/2026 (data local de Fortaleza; 01/12/2026 em UTC), associada ao commit `19578798649d7b262a9f417dd53cbd1568e66683`. Cinco verificações pós-lançamento foram confirmadas pelo mantenedor. O versionamento do software é independente da revisão metodológica, dos formatos de armazenamento e dos parâmetros de cache.
