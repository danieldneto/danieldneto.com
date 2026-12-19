## O problema invisível: colar dados críticos em IAs na nuvem

Assistentes de Inteligência Artificial viraram parte da rotina de quem desenvolve software e administra infraestrutura. O risco aparece quando a praticidade faz o profissional colar no prompt **arquivos `.env`, chaves de API, dumps de banco de dados, logs com dados pessoais (LGPD), contratos de clientes ou trechos proprietários de código corporativo** em serviços hospedados em servidores de terceiros.

> A regra de ouro da segurança da informação continua valendo na era da IA: antes de enviar qualquer texto para fora da sua rede, pergunte se você publicaria aquela informação em um relatório externo.

Mesmo quando provedores oferecem políticas de privacidade ou planos corporativos, **o tráfego e o processamento fora do ambiente controlado ampliam a superfície de exposição**, criam dependência jurídica/contratual e podem violar normas internas de compliance ou a própria LGPD.

---

## Por que a IA Local mudou esse cenário

Hoje não é mais necessário escolher entre "produtividade com IA" e "privacidade de dados". Com modelos open-weights otimizados e quantizados (como famílias Llama, Qwen, DeepSeek, Mistral e Gemma), é totalmente viável rodar LLMs **100% localmente** em notebooks modernos, workstations com GPU ou servidores internos da empresa.

### Ferramentas maduras para rodar IA local

| Ferramenta | Indicação de uso | Destaque |
| --- | --- | --- |
| **Ollama** | Uso diário no terminal, IDEs e APIs locais | Instalação simples e API compatível com OpenAI |
| **LM Studio** | Interface gráfica para testar modelos rapidamente | Fácil controle de quantização e uso de GPU/RAM |
| **llama.cpp** | Máximo controle e performance em CPU/GPU | Base C/C++ leve usada por vários runtimes |
| **vLLM** | Servidores internos compartilhados por equipe | Alto throughput para múltiplas requisições simultâneas |

Exemplo prático iniciando um modelo local via Ollama e consumindo pela API interna sem nenhum byte sair da máquina:

```bash
# Baixa e executa um modelo focado em código localmente
ollama run qwen2.5-coder:7b

# Chamada local via HTTP (localhost apenas)
curl http://localhost:11434/api/generate -d '{
  "model": "qwen2.5-coder:7b",
  "prompt": "Revise esta query SQL buscando gargalos de índice.",
  "stream": false
}'
```

---

## Matriz prática: o que pode e o que NÃO deve ir para a nuvem

Adotar uma política simples de classificação evita decisões impulsivas no meio de um incidente em produção:

1. **Nunca envie para IAs externas (Uso estritamente local ou sanitizado):**
   - Credenciais, tokens JWT reais, senhas, chaves privadas e arquivos `.env`.
   - Dados pessoais identificáveis (CPF, CNPJ vinculado a sócios/clientes, e-mails reais, telefones, laudos e documentos).
   - Código-fonte proprietário sob NDA, topologia interna de rede e dumps reais de banco.
2. **Envie apenas após anonimização (quando precisar de modelos maiores):**
   - Stack traces com IPs, nomes de host e tokens substituídos por placeholders (`<HOST_INTERNO>`, `<TOKEN>`).
   - Schemas SQL genéricos com nomes de tabelas fictícios e dados sintéticos.
3. **Livre para uso geral:**
   - Dúvidas conceituais de arquitetura, documentação pública, algoritmos genéricos e exemplos de estudo.

## Boas práticas para implementar IA local com segurança

- **Desconecte o tráfego externo quando testar dados sensíveis**: garanta que o serviço escute apenas em `127.0.0.1` (ou rede interna protegida por VPN/firewall).
- **Use RAG local para documentação interna**: indexe manuais, runbooks e procedimentos em bancos vetoriais locais para consultas rápidas sem vazamento.
- **Automatize a higiene antes de qualquer prompt**: crie o hábito de sanitizar logs e usar dados *mockados* mesmo em ambientes internos.

## Conclusão

IA local não substitui necessariamente todos os modelos de fronteira em tarefas genéricas, mas resolve com excelência aquilo que mais importa no mundo corporativo: **soberania sobre os dados, privacidade real, custo previsível e disponibilidade offline**. Saber separar o que pode ir para a nuvem do que deve ficar dentro de casa é hoje uma competência fundamental de qualquer desenvolvedor e profissional de infraestrutura.
