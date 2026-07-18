# Exercício 02 — Filtro de lista em tempo real 🟡

## Enunciado

Crie uma lista `<ul>` fixa com pelo menos 6 `<li>` de nomes de frutas, e um `<input>` de busca acima dela. A cada tecla digitada no input (evento `input`), esconda (usando `classList` + CSS, ou `style.display`) os itens da lista cujo texto **não** contém o que foi digitado (ignorando maiúsculo/minúsculo).

## Dica

Use `.toLowerCase()` (módulo 06) tanto no texto digitado quanto no texto de cada `<li>` antes de comparar com `.includes()`. Percorra os itens da lista com `.forEach()` (módulo 05), já que `querySelectorAll` retorna uma NodeList que aceita `.forEach()` diretamente.
