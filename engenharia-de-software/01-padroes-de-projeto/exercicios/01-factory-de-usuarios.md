# Exercício 01 — Factory de usuários 🟡

## Enunciado

Crie duas classes: `UsuarioComum` (com propriedade `permissoes = ["ler"]`) e `UsuarioAdmin` (com propriedade `permissoes = ["ler", "escrever", "deletar"]`). Depois, crie uma função `criarUsuario(nome, tipo)` que, de acordo com `tipo` (`"comum"` ou `"admin"`), instancia a classe correta, atribuindo `nome` a ela.

```js
const ana = criarUsuario("Ana", "comum");
const beto = criarUsuario("Beto", "admin");

console.log(ana.permissoes);  // ["ler"]
console.log(beto.permissoes); // ["ler", "escrever", "deletar"]
```

## Reflexão

Se amanhã surgir um terceiro tipo (`"moderador"`), o que precisa mudar no código que **usa** `criarUsuario` (o código que chama a função)? E o que muda dentro da própria fábrica? Essa separação é o benefício central do padrão Factory.
