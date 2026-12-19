## Por que o CNPJ está mudando para o padrão alfanumérico

Com o crescimento contínuo do número de empresas registradas no Brasil, a combinação puramente numérica de 14 dígitos caminha para o esgotamento. A Receita Federal definiu a adoção do **CNPJ alfanumérico**, mantendo o tamanho de 14 posições: as **12 primeiras posições** passam a aceitar letras maiúsculas (`A-Z`) e números (`0-9`), enquanto os **2 dígitos verificadores finais** continuam numéricos.

Ao participar do desenvolvimento do **OpenCNPJ**, preparar o código desde cedo para suportar tanto o formato clássico quanto o novo formato alfanumérico evitou retrabalho em banco de dados, frontend e APIs.

---

## O que muda no algoritmo de validação

A regra central continua sendo o **módulo 11** com os mesmos pesos clássicos, porém cada caractere das 12 primeiras posições é convertido usando seu código ASCII subtraído de `48`:

- Para dígitos `'0'` a `'9'`: `'0'.charCodeAt(0) - 48 = 0` até `9` (totalmente retrocompatível!).
- Para letras `'A'` a `'Z'`: `'A'.charCodeAt(0) - 48 = 17` até `'Z' = 42`.

```ts
const WEIGHTS_DV1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const WEIGHTS_DV2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

function charToCnpjValue(char: string): number {
  return char.charCodeAt(0) - 48;
}

function calcDigit(base: string, weights: number[]): number {
  const sum = weights.reduce((acc, w, idx) => acc + charToCnpjValue(base[idx]) * w, 0);
  const remainder = sum % 11;
  return remainder < 2 ? 0 : 11 - remainder;
}

export function isValidCnpj(raw: string): boolean {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!/^[A-Z0-9]{12}[0-9]{2}$/.test(clean)) return false;
  if (/^([A-Z0-9])\1{13}$/.test(clean)) return false;

  const base12 = clean.slice(0, 12);
  const dv1 = calcDigit(base12, WEIGHTS_DV1);
  const dv2 = calcDigit(`${base12}${dv1}`, WEIGHTS_DV2);

  return clean.endsWith(`${dv1}${dv2}`);
}
```

## Impactos em Banco de Dados e APIs

1. **Nunca armazene CNPJ como `BIGINT`**: além de perder zeros à esquerda, quebra imediatamente com letras. Use `CHAR(14)` ou `VARCHAR(14)` normalizado em maiúsculas e sem pontuação.
2. **Revisão de máscaras no Frontend**: inputs que bloqueavam letras (`/\D/g`) devem aceitar `A-Z` nas 12 primeiras posições e normalizar para uppercase automaticamente.
3. **Cache inteligente**: consultas públicas têm alta taxa de leitura repetida; aplicar TTL e headers `ETag`/`Cache-Control` reduz latência e protege contra rate limits.

## Privacidade e Adequação à LGPD

> Dados públicos de pessoas jurídicas também exigem responsabilidade quando combinados com informações de sócios (QSA) ou documentos enviados para OCR.

Em sistemas de consulta empresarial e leitura documental:

- **Minimização de dados**: trafegue e exiba apenas os campos necessários para o caso de uso.
- **Processamento efêmero**: documentos enviados para extração ou geração de PDF não devem permanecer armazenados em disco após a resposta.
- **Transparência e logs limpos**: nunca registre dados pessoais sensíveis em logs de aplicação ou analytics.
