## Do "funciona na minha máquina" à produção previsível

Colocar uma aplicação em containers com Docker é simples; manter um ambiente Linux + Docker saudável em produção por meses sem surpresas exige disciplina operacional. Ao longo dos últimos anos administrando servidores, bancos de dados e serviços internos em produção, consolidei um checklist direto que evita a maioria dos incidentes recorrentes.

---

## 1. Multi-stage builds e usuário non-root

Nunca leve compiladores, caches de pacotes ou ferramentas de build para a imagem final. Além de reduzir o tamanho em até 80%, isso diminui drasticamente a superfície de ataque.

```dockerfile
# Stage 1: Build
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Runtime mínimo e seguro
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN addgroup -S appgroup && adduser -S appuser -G appgroup
COPY --from=builder --chown=appuser:appgroup /app/dist ./dist
COPY --from=builder --chown=appuser:appgroup /app/node_modules ./node_modules

USER appuser
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

### Checklist rápido de Dockerfile

- Fixe versões específicas das imagens base em vez de usar `latest`.
- Sempre crie um `.dockerignore` excluindo `node_modules`, `.git`, `.env` e artefatos locais.
- Defina `HEALTHCHECK` para o orquestrador identificar containers travados automaticamente.

## 2. Rotação de logs e limites de recursos

Um dos motivos mais comuns de queda silenciosa em servidores Linux é o disco atingir 100% por causa de logs sem rotação. No `docker-compose.yml`, sempre limite logs, memória e CPU:

```yaml
services:
  api:
    image: minha-api:1.4.2
    restart: unless-stopped
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "5"
    deploy:
      resources:
        limits:
          memory: 512M
          cpus: "1.0"
```

> Disco cheio derruba bancos de dados, impede criação de arquivos temporários e trava até sessões administrativas. Rotação de logs é obrigatória desde o dia 1.

## 3. Hardening básico do host Linux

| Camada | Boa prática recomendada |
| --- | --- |
| Acesso SSH | Desabilitar login por senha e root direto; usar chaves ED25519 |
| Firewall | Expor apenas portas necessárias (`80`, `443` e SSH restrito) com `ufw` ou `nftables` |
| Backups | Rotinas automatizadas de dump (PostgreSQL/MySQL) com teste periódico de restauração |
| Monitoramento | Alertas de disco (>80%), memória, expiração de TLS e status de containers |

## 4. Automação de rotinas com Bash e CI/CD

Qualquer tarefa executada manualmente mais de duas vezes merece um script versionado no Git. Automatizar validações de schema, backups pré-deploy e testes de fumaça (`smoke tests`) após subir uma nova imagem reduz drasticamente o tempo médio de recuperação (MTTR) e elimina falhas humanas em horários críticos.
