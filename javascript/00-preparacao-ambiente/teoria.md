# Módulo 00 — Preparação do ambiente

## Objetivo do módulo

Antes de escrever a primeira linha de lógica, o aluno precisa ter um ambiente funcional: um editor de código, o Node.js instalado e saber rodar um arquivo `.js` pelo terminal. Este módulo é curto, mas é o que evita 90% dos "não funciona na minha máquina" nos módulos seguintes.

## 1. O que é preciso para programar em JavaScript

JavaScript nasceu para rodar **dentro do navegador**, mas hoje também roda fora dele, no servidor, através do **Node.js** (um "motor" que executa JS fora do Chrome). Para este curso vamos usar as duas formas:

- **Navegador**: usado nos módulos de DOM/eventos (front-end).
- **Node.js**: usado para rodar os exemplos e exercícios de lógica, funções, POO, etc., sem depender de HTML.

## 2. Instalando o Node.js

1. Acesse [nodejs.org](https://nodejs.org) e baixe a versão **LTS** (Long Term Support — mais estável, recomendada para aprender).
2. Instale seguindo o instalador padrão do seu sistema operacional.
3. Verifique a instalação abrindo o terminal e rodando:

```bash
node -v
npm -v
```

Se aparecer um número de versão em cada comando (ex: `v20.11.0` e `10.2.4`), está tudo certo. `npm` (Node Package Manager) já vem junto com o Node e será usado a partir do módulo 10.

## 3. Editor de código

Recomendado: **Visual Studio Code** (gratuito, leve, com ótimo suporte a JS).

Extensões úteis para instalar já de cara (mostrar instalando ao vivo na aula):
- **ESLint** — aponta erros e más práticas no código.
- **Prettier** — formata o código automaticamente.
- **Live Server** — sobe uma página HTML local com recarregamento automático (útil no módulo de DOM).

## 4. Rodando o primeiro script

Criar um arquivo `ola.js`:

```js
console.log("Olá, mundo!");
```

Rodar no terminal, na mesma pasta do arquivo:

```bash
node ola.js
```

Saída esperada:

```
Olá, mundo!
```

`console.log` é a forma mais básica de "imprimir" algo na tela — é o comando que mais vamos usar durante todo o curso para ver o resultado do nosso código.

## 5. Rodando JavaScript no navegador (preview)

Abrir o DevTools do navegador (F12 ou botão direito → Inspecionar → aba Console) e digitar:

```js
console.log("Rodando no navegador!");
```

Mostrar que o mesmo `console.log` funciona nos dois ambientes — isso ilustra que a **linguagem é a mesma**, o que muda é o ambiente de execução (isso será retomado com mais detalhes no módulo 11).

## 6. Estrutura de pastas do curso

Mostrar a estrutura de pastas deste material e explicar a convenção (`teoria.md`, `exemplos/`, `exercicios/`, `solucoes/`) — o aluno vai conviver com isso até o fim do curso.

## Checklist de fim de módulo

- [ ] Node.js instalado e `node -v` funcionando.
- [ ] VS Code instalado com ESLint, Prettier e Live Server.
- [ ] Rodou `console.log` com sucesso pelo terminal (`node arquivo.js`).
- [ ] Rodou `console.log` no console do navegador.
