# Solução 01 — Classificando complexidade

- **A — O(1)**: acessa apenas duas posições fixas do array (`[0]` e `[length-1]`), não importa se o array tem 3 ou 3 milhões de itens.
- **B — O(n)**: `.reduce()` passa por cada item **uma vez**, então o tempo cresce linearmente com o tamanho do array.
- **C — O(n²)**: dois laços aninhados, cada um percorrendo o array inteiro — para cada item, comparamos com TODOS os outros itens (incluindo ele mesmo), então o número de comparações cresce com o quadrado do tamanho.
- **D — O(n)**: `.includes()` (assim como `.find()`, `.indexOf()`) percorre o array item por item até achar (ou até o fim, se não achar) — no pior caso, é equivalente a um `for` completo.

## Ponto-chave da aula

C é o padrão mais perigoso de "O(n²) escondido" — parece inofensivo porque não tem `for` dentro de `for` visível de cara em código real (às vezes está escondido dentro de `.filter()` chamando `.includes()` de outro array, por exemplo), mas o efeito de desempenho é o mesmo.
