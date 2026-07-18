# Exercício 01 — Contador de cliques 🟢

## Enunciado

Crie uma página HTML com um `<button>` e um `<p>` mostrando "Cliques: 0". A cada clique no botão, incremente o número exibido no parágrafo.

## Estrutura sugerida

```html
<button id="botao">Clicar</button>
<p id="contador">Cliques: 0</p>
```

## Dica

Guarde o número de cliques numa variável fora do listener (para ela "persistir" entre os cliques — reveja closures no módulo 04, se necessário), e atualize o `textContent` do parágrafo a cada clique.
