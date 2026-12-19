## Contratos claros são a base de qualquer API longeva

Seja construindo microsserviços corporativos em **Java (Spring Boot)** ou APIs ágeis em **Node.js (TypeScript + Express/Fastify)**, o maior custo de um backend raramente está na escrita inicial — está na manutenção e integração com clientes web, mobile e terceiros meses depois.

---

## 1. Padronização de erros (RFC 9457 / Problem Details)

Clientes frontend e mobile sofrem quando cada endpoint devolve um formato diferente de erro. Adotar um envelope padronizado reduz condicionais defensivas e facilita diagnósticos em produção:

```json
{
  "type": "https://danieldneto.com/errors/validation-error",
  "title": "Dados de entrada inválidos",
  "status": 422,
  "detail": "O campo 'email' deve conter um endereço válido.",
  "instance": "/api/v1/usuarios",
  "traceId": "9f8b2d3c-4e1a-4c8d-9b60-21f40c7ab311"
}
```

### No Spring Boot

Centralizar exceções com `@RestControllerAdvice` e `ProblemDetail` (nativo no Spring Framework 6+) garante consistência em toda a aplicação sem duplicar blocos `try/catch` nos controllers.

## 2. Autenticação JWT sem armadilhas clássicas

- **Access tokens curtos** (ex.: 15 minutos) combinados com **Refresh tokens rotacionados** e revogáveis no banco.
- **Nunca guarde dados sensíveis no payload do JWT** — o payload é apenas Base64URL, não criptografado.
- **Valide `iss`, `aud` e `exp`** rigorosamente na camada de middleware/filter.

## 3. Idempotência, paginação e timeouts

| Prática | Problema que resolve |
| --- | --- |
| Paginação obrigatória (`page`, `limit` com teto máximo) | Evita queries sem limite derrubando memória do servidor |
| `Idempotency-Key` em rotas críticas (`POST`) | Impede duplicação de registros em retries de redes móveis instáveis |
| Timeouts explícitos em chamadas HTTP e SQL | Evita esgotamento de thread pool / event loop quando um parceiro fica lento |
| Testes de contrato e integração (JUnit 5 / Supertest) | Garante que refatorações não quebrem clientes em produção |

## 4. Observabilidade desde o primeiro deploy

> Se você só descobre que a API está lenta quando um usuário reclama, falta telemetria básica.

Inclua **logs estruturados em JSON** com `traceId` por requisição, métricas de latência (`p50`, `p95`, `p99`) e um endpoint `/health` separando *liveness* (processo vivo) de *readiness* (banco de dados e dependências acessíveis). Com esses fundamentos, tanto projetos em Spring Boot quanto em Node.js evoluem com segurança e previsibilidade.
