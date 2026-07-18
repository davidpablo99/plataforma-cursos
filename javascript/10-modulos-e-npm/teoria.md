# Módulo 10 — Módulos e ecossistema npm

## Objetivo do módulo

Até aqui todo código ficou em um único arquivo. Projetos reais são divididos em vários arquivos (**módulos**), cada um com uma responsabilidade, e usam bibliotecas prontas de terceiros através do **npm**. Este módulo ensina a organizar código em múltiplos arquivos e a usar o ecossistema de pacotes do Node.

## 1. Por que dividir em módulos

Um arquivo de 2000 linhas é difícil de navegar, testar e entender. Dividir em módulos por responsabilidade (ex: `calculos.js`, `validacoes.js`, `usuario.js`) deixa cada arquivo pequeno, focado, e reutilizável em outros projetos. Esse princípio será aprofundado no curso de Engenharia de Software (Arquitetura de Software).

## 2. ES Modules (`import`/`export`) — o padrão moderno

```js
// arquivo: matematica.js
export function somar(a, b) {
  return a + b;
}

export function subtrair(a, b) {
  return a - b;
}

export const PI = 3.14159;

export default function multiplicar(a, b) { // "export default" — só um por arquivo
  return a * b;
}
```

```js
// arquivo: principal.js
import multiplicar, { somar, subtrair, PI } from "./matematica.js";

console.log(somar(2, 3));       // 5
console.log(multiplicar(4, 5)); // 20
console.log(PI);                // 3.14159
```

- **`export`** nomeado: pode ter vários por arquivo, importados entre chaves `{ }`.
- **`export default`**: só um por arquivo, importado sem chaves, com qualquer nome escolhido por quem importa.
- Para usar `import`/`export` no Node, é preciso adicionar `"type": "module"` no `package.json` (seção 5), ou usar a extensão `.mjs`.

## 3. CommonJS (`require`/`module.exports`) — o padrão histórico do Node

```js
// arquivo: matematica.js
function somar(a, b) {
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

module.exports = { somar, subtrair };
```

```js
// arquivo: principal.js
const { somar, subtrair } = require("./matematica");

console.log(somar(2, 3)); // 5
```

CommonJS é o padrão usado historicamente pelo Node (sem precisar de configuração extra) e ainda muito comum em código legado e em bibliotecas mais antigas. **Para projetos novos, prefira ES Modules** — é o padrão oficial da linguagem, funciona igual no navegador e no Node, e é o que a maioria dos tutoriais/documentação atuais usa.

## 4. `npm` — o gerenciador de pacotes

`npm` (Node Package Manager) vem junto com o Node e permite instalar código de terceiros (bibliotecas) publicado por outros desenvolvedores.

```bash
npm init -y          # cria um package.json com valores padrão
npm install lodash   # instala a biblioteca "lodash" como dependência
npm install --save-dev jest  # instala como dependência de DESENVOLVIMENTO (só p/ testar/buildar)
npm uninstall lodash # remove uma dependência
npm list             # lista o que está instalado
```

## 5. `package.json` — o "RG" do projeto

```json
{
  "name": "meu-projeto",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "test": "jest"
  },
  "dependencies": {
    "lodash": "^4.17.21"
  },
  "devDependencies": {
    "jest": "^29.7.0"
  }
}
```

- **`dependencies`**: bibliotecas necessárias para o programa **rodar** em produção.
- **`devDependencies`**: ferramentas necessárias só durante o **desenvolvimento** (testes, linters, bundlers) — não vão para produção.
- **`scripts`**: atalhos de comando, rodados com `npm run nome-do-script` (ou `npm start`/`npm test` sem o "run", por convenção).
- **`type: "module"`**: habilita `import`/`export` (ES Modules) no projeto.

## 6. Versionamento semântico (SemVer)

```
^4.17.21
│ │  │  └── patch: correções de bug, sem quebrar nada
│ │  └───── minor: funcionalidade nova, compatível com o que já existia
│ └──────── major: pode ter mudanças que QUEBRAM código existente
```

- `^4.17.21`: aceita atualizações de minor/patch (`4.18.0`, `4.17.22`), mas não de major (`5.0.0`).
- `~4.17.21`: aceita só atualizações de patch (`4.17.22`), não de minor.
- `4.17.21` (sem símbolo): trava exatamente nessa versão.

Ao atualizar uma dependência de **major** version, é esperado revisar o changelog da biblioteca — pode haver mudanças que quebram seu código.

## 7. `node_modules` e `package-lock.json`

- **`node_modules/`**: pasta onde o npm baixa fisicamente todas as bibliotecas instaladas (inclusive as dependências das dependências). **Nunca é versionada no Git** (vai num `.gitignore`) — é grande e é sempre reconstruível a partir do `package.json`.
- **`package-lock.json`**: trava as versões **exatas** de tudo que foi instalado (inclusive dependências indiretas), garantindo que todo mundo do time (e o servidor de produção) instale exatamente as mesmas versões. **Este arquivo DEVE ser versionado no Git.**

## 8. `npx` — rodando pacotes sem instalar globalmente

```bash
npx create-react-app meu-app   # baixa e roda o pacote uma vez, sem instalar permanentemente
```

Útil para ferramentas usadas ocasionalmente (geradores de projeto, scripts pontuais), evitando poluir o sistema com instalações globais.

## 9. Organizando um projeto pequeno em módulos

```
meu-projeto/
├── package.json
├── index.js          # ponto de entrada
├── src/
│   ├── usuario.js     # lógica relacionada a usuário
│   ├── produto.js     # lógica relacionada a produto
│   └── utils/
│       └── formatacao.js
└── node_modules/       # gerado pelo npm, não versionado
```

```js
// index.js
import { criarUsuario } from "./src/usuario.js";
import { formatarPreco } from "./src/utils/formatacao.js";

const usuario = criarUsuario("Ana");
console.log(formatarPreco(99.9));
```

Esse tipo de organização por pasta/responsabilidade é a base do que será aprofundado no curso de Engenharia de Software (Arquitetura de Software).

## Resumo do módulo

- Dividir código em módulos (arquivos) por responsabilidade melhora manutenção e reuso.
- ES Modules (`import`/`export`) é o padrão moderno; CommonJS (`require`/`module.exports`) é o padrão histórico do Node.
- `npm` instala bibliotecas de terceiros; `package.json` documenta o projeto e suas dependências.
- Versionamento semântico (`^`, `~`) controla quais atualizações são aceitas automaticamente.
- `node_modules` nunca vai para o Git; `package-lock.json` sempre vai.
