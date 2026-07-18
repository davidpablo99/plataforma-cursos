# Solução 02 — Usando uma biblioteca externa de verdade

## Passo a passo

```bash
mkdir exercicio-dayjs && cd exercicio-dayjs
npm init -y
npm install dayjs
```

Editar o `package.json` gerado para adicionar `"type": "module"` (ou usar `require` no lugar de `import`, já que dayjs suporta os dois).

`index.js`:
```js
import dayjs from "dayjs";

console.log(dayjs().format("DD/MM/YYYY"));
```

Rodar:
```bash
node index.js
```

## Resposta da reflexão sobre o `package.json`

`dayjs` entra em **`dependencies`**, não em `devDependencies` — porque o programa **precisa** dela para rodar em produção (ela é usada dentro da lógica do programa, não é uma ferramenta usada só durante o desenvolvimento como um linter ou um framework de teste). A regra prática: se o código de produção faz `import`/`require` de algo, é `dependencies`; se é uma ferramenta que só roda enquanto você desenvolve/testa/builda, é `devDependencies`.

## Resposta da reflexão sobre "na mão" vs biblioteca

Fazer isso com `Date` nativo (módulo 06) exigiria escrever manualmente:
```js
const hoje = new Date();
const dia = String(hoje.getDate()).padStart(2, "0");
const mes = String(hoje.getMonth() + 1).padStart(2, "0"); // +1 por causa do mês 0-11!
const ano = hoje.getFullYear();
console.log(`${dia}/${mes}/${ano}`);
```
Funciona, mas é mais código, mais chance de esquecer o `+1` do mês, e não escala bem para formatos mais complexos (fusos horários, "há 3 dias", diferenças relativas). Bibliotecas maduras como `dayjs` já resolveram esses detalhes de forma testada — reescrever tudo do zero na maioria das vezes não compensa o tempo de desenvolvimento nem é tão confiável quanto uma biblioteca usada por milhões de projetos.
