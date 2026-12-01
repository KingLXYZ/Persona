# Roadmap — Persona

Possibilidades de manutenção futura, sem prazo ou compromisso de implementação. Este documento não representa funcionalidades já entregues.

## Melhorias técnicas adiadas

| Melhoria | Estado | Justificativa |
| --- | --- | --- |
| Modularização do controlador de resultados (`resultado-v3.js`) | Adiada | Benefício de manutenção reconhecido, mas uma refatoração ampla não era necessária antes do lançamento. |
| Centralização ampla das validações | Adiada | Os contratos de datas, identificadores, revisões e formatos históricos possuem diferenças que exigem cautela. |

As duas decisões foram aprovadas pelo responsável em 30/11/2026 (itens internos 20 e 21). Reavaliar quando houver necessidade concreta de manutenção; preservar compatibilidade, acrescentar testes pertinentes e evitar refatorações que alterem o comportamento sem intenção explícita.

Consultar o [registro original das decisões](historico-desenvolvimento.md) e os [contratos do questionário](referencia-questionario.md).

## Critérios de evolução

- Priorizar falhas reproduzíveis e necessidades reais de usuários.
- Preservar acessibilidade, privacidade e compatibilidade dos registros.
- Distinguir a versão do software da revisão do instrumento.
- Qualquer evolução metodológica deve considerar os limites descritos na [metodologia pública](https://kinglxyz.github.io/Persona/metodologia.html#limites).
