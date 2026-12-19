## O fascínio (e a armadilha) do "Vibe Coding"

O termo *vibe coding* se popularizou para descrever o hábito de pedir funcionalidades inteiras para uma IA, aceitar blocos enormes de código sem ler com atenção, testar superficialmente e repetir o ciclo até "parecer que funciona". Para um protótipo descartável de 15 minutos, isso até pode entreter — mas em **engenharia de software real**, essa abordagem cobra uma fatura cara muito rápido.

Quando você commita código que não entende:

- **Você perde a capacidade de depurar em produção**: na primeira exceção crítica às 22h, não sabe onde o estado mutou ou por que uma query travou o banco.
- **Vulnerabilidades passam despercebidas**: injeção de SQL, exposição de rotas sem autenticação, vazamento de memória e dependências desnecessárias entram silenciosamente.
- **Seu aprendizado estagna**: terceirizar o raciocínio reduz sua autonomia técnica em vez de ampliá-la.

> A IA pode acelerar drasticamente quem domina os fundamentos — e mascarar perigosamente as lacunas de quem parou de estudar.

---

## Como usar IA para aprender de verdade e evoluir como dev

A diferença entre *vibe coding* e **engenharia assistida por IA** está em quem está no volante. Em vez de pedir *"faça tudo para mim"*, trate a IA como um **mentor técnico, revisor de código e parceiro de arquitetura**.

### 1. Peça explicações e trade-offs antes do código

Em vez de aceitar a primeira implementação gerada, explore o *porquê*:

- *"Quais são os prós e contras de resolver isso com filas assíncronas versus processamento síncrono?"*
- *"Que casos de borda podem quebrar essa implementação sob concorrência?"*
- *"Explique passo a passo como esse algoritmo funciona e qual a complexidade de tempo e memória."*

### 2. Escreva a lógica central primeiro e use a IA para revisão crítica

Escrever o primeiro rascunho força seu cérebro a modelar o problema. Depois, peça uma revisão rigorosa:

```text
Prompt útil para aprendizado:
"Revise este serviço em Spring Boot apontando:
1) Possíveis falhas de segurança ou concorrência;
2) Violações de responsabilidade única;
3) Casos de borda que eu deveria cobrir com JUnit 5.
Não reescreva tudo de uma vez — explique cada ponto primeiro."
```

### 3. Comparativo direto: Vibe Coding vs. Engenharia com IA

| Dimensão | Vibe Coding | IA para Aprendizado & Engenharia |
| --- | --- | --- |
| Postura | Aceita código sem entender o fluxo interno | Lê, questiona e domina cada linha commitada |
| Arquitetura | Acumula código colado e inconsistente | Define contratos, camadas e padrões antes |
| Erros e bugs | Cola o erro no chat no escuro até sumir | Investiga causa raiz e aprende o mecanismo |
| Testes | Quase inexistentes ou frágeis | Valida regras de negócio e cenários de borda |
| Evolução pessoal | Dependência crescente da ferramenta | Crescimento acelerado de repertório técnico |

---

## Um checklist honesto antes de abrir um Pull Request

Antes de aprovar qualquer alteração feita com apoio de IA, faça quatro perguntas simples a si mesmo:

1. **Consigo explicar em voz alta o que cada função faz sem olhar para o prompt?**
2. **Entendo todas as novas dependências adicionadas ao projeto?**
3. **Sei como testar e reverter essa mudança caso algo falhe em produção?**
4. **O código segue os mesmos padrões e convenções do restante do repositório?**

Se a resposta para alguma dessas perguntas for *"não"*, o momento é de estudar aquele trecho — não de fazer merge.

## Conclusão

Usar Inteligência Artificial no desenvolvimento não é trapaça nem atalho preguiçoso: é uma ferramenta poderosa de amplificação. Quando usada para **entender fundamentos, desafiar decisões técnicas e revisar qualidade**, ela te torna um engenheiro melhor a cada projeto. A responsabilidade final pelo código em produção sempre será humana.
