# Exercício 02 — Usando uma biblioteca externa de verdade 🟡

## Enunciado

1. Crie uma pasta nova, rode `npm init -y`.
2. Instale a biblioteca `dayjs` (`npm install dayjs`) — uma alternativa leve ao `Date` nativo (módulo 06), que resolve boa parte das dores de trabalhar com datas.
3. Crie um arquivo `index.js` que importa `dayjs` e imprime a data de hoje formatada como `DD/MM/AAAA`.

```js
import dayjs from "dayjs";

console.log(dayjs().format("DD/MM/YYYY"));
```

4. Abra o `package.json` gerado e identifique: onde ficou registrada a dependência `dayjs`? Ela foi para `dependencies` ou `devDependencies`? Por quê?

## Reflexão

Compare a linha `dayjs().format("DD/MM/YYYY")` com o jeito "na mão" usando `Date` do módulo 06 (`getDate()`, `getMonth()+1`, `getFullYear()`, concatenando com `padStart`). Isso ilustra por que projetos reais usam bibliotecas prontas para problemas já resolvidos, em vez de reinventar tudo.
