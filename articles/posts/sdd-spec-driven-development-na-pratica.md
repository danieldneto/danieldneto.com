## O custo oculto de começar a codar sem especificação

Grande parte do retrabalho em projetos de software não nasce de problemas complexos de sintaxe ou framework — nasce de **ambiguidade**. Quando um time (ou um desenvolvedor assistido por IA) parte direto para o código com uma ideia vaga na cabeça, regras de negócio ficam implícitas, casos de borda só aparecem em produção e cada ajuste gera efeitos colaterais inesperados.

É exatamente esse gargalo que o **Spec-Driven Development (SDD)** — *Desenvolvimento Orientado a Especificações* — resolve.

> Código é a expressão executável de uma decisão. Quanto mais clara a especificação antes da implementação, menor o retrabalho e maior a previsibilidade da entrega.

---

## O que é Spec-Driven Development (SDD)

No SDD, a **especificação deixa de ser um documento burocrático esquecido** e passa a ser um **artefato vivo, versionado no próprio repositório**, escrito antes da implementação. Ela define de forma objetiva:

- **Contexto e objetivo**: qual problema real está sendo resolvido e o que está *fora de escopo*.
- **Contratos e modelos de dados**: entradas, saídas, formatos JSON/SQL, códigos de erro e limites.
- **Regras de negócio e casos de borda**: o que acontece com dados inválidos, falhas de rede, retries ou permissões negadas.
- **Critérios de aceitação verificáveis**: como provar objetivamente que a entrega está pronta.

---

## Por que o SDD brilha ainda mais com IA e times modernos

Quando trabalhamos com agentes e assistentes de IA — ou em squads distribuídos —, **contexto ambíguo produz código ambíguo**. Ao fornecer uma especificação enxuta e precisa, o fluxo de desenvolvimento muda completamente de patamar:

| Etapa do Fluxo SDD | O que acontece na prática | Benefício direto |
| --- | --- | --- |
| **1. Especificação (`spec.md`)** | Define escopo, contratos, restrições e critérios de aceite | Alinha negócio, backend, frontend e QA antes da primeira linha |
| **2. Plano Técnico (`plan.md`)** | Quebra a spec em arquivos, migrações, riscos e testes | Evita decisões arquiteturais improvisadas no meio do caminho |
| **3. Implementação** | Codificação guiada pela spec (manual ou assistida por IA) | Menos alucinação, menos refactor e código aderente ao padrão |
| **4. Verificação** | Testes automatizados validando cada critério da spec | Garantia real de conformidade, não apenas "rodou sem erro" |

---

## Exemplo enxuto de uma Spec funcional

Uma boa especificação não precisa ter 40 páginas — muitas vezes **1 página bem escrita em Markdown** vale mais do que dias de reuniões:

```markdown
# Spec: Endpoint de Consulta de CNPJ Alfanumérico

## Objetivo
Permitir consulta validada de CNPJs no formato numérico e alfanumérico (14 caracteres).

## Regras de Negócio
- Normalizar entrada removendo pontuação e convertendo letras para maiúsculas.
- Validar dígitos verificadores via módulo 11 (tabela ASCII - 48).
- Retornar HTTP 422 (Problem Details) para formatos inválidos.

## Fora de Escopo
- Armazenamento permanente de documentos enviados pelo usuário.

## Critérios de Aceitação
- [ ] Aceita CNPJ numérico válido e retorna HTTP 200.
- [ ] Aceita CNPJ alfanumérico válido e retorna HTTP 200.
- [ ] Rejeita CNPJ com DV incorreto retornando HTTP 422 estruturado.
- [ ] Tempo de resposta p95 abaixo de 250ms com cache ativo.
```

## Como adotar SDD sem burocratizar o projeto

1. **Versione as specs junto com o código** (ex.: pasta `docs/specs/`), revisando a spec no próprio Pull Request ou antes dele.
2. **Foque em clareza, não em volume**: bullets objetivos, contratos explícitos e seção clara de *"Fora de Escopo"*.
3. **Use os critérios de aceitação como roteiro de testes**: cada item da spec vira diretamente um teste unitário ou de integração.
4. **Atualize a spec quando a regra mudar**: se o contrato evoluiu, a especificação evolui no mesmo commit.

## Conclusão

Adotar **Spec-Driven Development** eleva o nível de maturidade técnica de qualquer projeto. Você troca improviso por intencionalidade, reduz drasticamente o retrabalho, facilita o onboarding de novos integrantes e extrai resultados muito mais confiáveis de ferramentas de IA. Antes de acelerar no código, vale sempre investir alguns minutos deixando a especificação cristalina.
