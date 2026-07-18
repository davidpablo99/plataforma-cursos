# Módulo 02 — Algoritmos e complexidade

## Objetivo do módulo

Duas soluções para o mesmo problema podem ter desempenhos radicalmente diferentes conforme os dados crescem. Este módulo ensina a **medir e comparar** algoritmos de forma objetiva (notação Big O), e aplica isso em busca, ordenação e recursão — base teórica para as decisões de performance do curso de Engenharia de Software (Performance e Otimização).

## 1. Por que "funciona" não é suficiente

Um algoritmo que resolve o problema em 10ms para 100 itens pode levar 10 minutos para 1 milhão de itens, dependendo de **como** ele escala. Precisamos de uma forma de descrever esse comportamento independente da máquina, da linguagem, do dia — é isso que a notação Big O faz.

## 2. Notação Big O — o essencial

Big O descreve como o **tempo de execução** (ou uso de memória) cresce conforme o **tamanho da entrada (n)** cresce, no pior caso.

| Notação | Nome | Exemplo |
|---|---|---|
| `O(1)` | Constante | Acessar `array[0]` — sempre no mesmo tempo, não importa o tamanho do array |
| `O(log n)` | Logarítmica | Busca binária — a cada passo, elimina metade das opções |
| `O(n)` | Linear | Percorrer um array inteiro uma vez (`for`, `.map`, `.filter`) |
| `O(n log n)` | Log-linear | Algoritmos de ordenação eficientes (a maioria dos `.sort()` nativos) |
| `O(n²)` | Quadrática | Laço aninhado percorrendo o mesmo array duas vezes (ex: bubble sort) |
| `O(2ⁿ)` | Exponencial | Recursão ingênua (ex: Fibonacci sem memoização, módulo 04) |

```js
function primeiro(array) {        // O(1) — não importa o tamanho do array
  return array[0];
}

function somarTodos(array) {      // O(n) — um passo por item
  return array.reduce((acc, n) => acc + n, 0);
}

function temDuplicados(array) {   // O(n²) — para cada item, compara com todos os outros
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length; j++) {
      if (i !== j && array[i] === array[j]) return true;
    }
  }
  return false;
}
```

> Regra prática: ao ver um laço dentro de outro laço percorrendo os **mesmos dados**, desconfie de O(n²) — muitas vezes existe uma solução O(n) usando `Set`/`Map` (módulo 01 deste curso (Estruturas de Dados Avançadas)) em vez de comparação par a par.

## 3. Busca linear x busca binária

**Busca linear** (`O(n)`): percorre item por item até encontrar (ou não) — funciona em qualquer array, ordenado ou não.

```js
function buscaLinear(array, alvo) {
  for (let i = 0; i < array.length; i++) {
    if (array[i] === alvo) return i;
  }
  return -1;
}
```

**Busca binária** (`O(log n)`): exige um array **ordenado**. A cada passo, compara o alvo com o item do meio e descarta a metade que não pode conter o alvo — dobrar o tamanho do array adiciona só **um** passo a mais na busca.

```js
function buscaBinaria(arrayOrdenado, alvo) {
  let inicio = 0;
  let fim = arrayOrdenado.length - 1;

  while (inicio <= fim) {
    const meio = Math.floor((inicio + fim) / 2);

    if (arrayOrdenado[meio] === alvo) return meio;
    if (arrayOrdenado[meio] < alvo) {
      inicio = meio + 1; // alvo está na metade de cima
    } else {
      fim = meio - 1;    // alvo está na metade de baixo
    }
  }

  return -1; // não encontrado
}

console.log(buscaBinaria([1, 3, 5, 7, 9, 11, 13], 7)); // 3
```

Para um array de 1 milhão de itens ordenados, busca linear pode levar até 1 milhão de comparações; busca binária leva no máximo **~20** comparações (log₂ de 1 milhão).

## 4. Ordenação — visão geral

Implementar algoritmos de ordenação do zero é mais um exercício didático do que prática recomendada — em código real, use sempre `.sort()` nativo (já otimizado). Mas entender o **Bubble Sort** (o mais simples de visualizar) ajuda a entender complexidade na prática:

```js
function bubbleSort(array) {
  const copia = [...array]; // não mutar o array original (módulo 05)
  for (let i = 0; i < copia.length; i++) {
    for (let j = 0; j < copia.length - i - 1; j++) {
      if (copia[j] > copia[j + 1]) {
        [copia[j], copia[j + 1]] = [copia[j + 1], copia[j]]; // troca (destructuring, módulo 05)
      }
    }
  }
  return copia;
}

console.log(bubbleSort([5, 2, 8, 1, 9])); // [1, 2, 5, 8, 9]
```

Bubble Sort é `O(n²)` — dois laços aninhados percorrendo (quase) o array inteiro. `.sort()` nativo do JS usa algoritmos como Timsort, que são `O(n log n)` — muito mais rápido para arrays grandes.

```js
console.log([5, 2, 8, 1, 9].sort((a, b) => a - b)); // sempre prefira isso na prática
```

## 5. Recursão e memoização

Retomando o Fibonacci recursivo do módulo 04: sua complexidade é `O(2ⁿ)` — cresce absurdamente rápido, porque a mesma sub-chamada é recalculada várias vezes (ex: `fibonacci(3)` é calculado várias vezes dentro de `fibonacci(6)`).

**Memoização**: guardar (em cache) o resultado de cada chamada já feita, para nunca recalcular o mesmo valor duas vezes.

```js
function fibonacciMemo(n, cache = new Map()) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  if (cache.has(n)) return cache.get(n); // já calculamos antes, reaproveita

  const resultado = fibonacciMemo(n - 1, cache) + fibonacciMemo(n - 2, cache);
  cache.set(n, resultado);
  return resultado;
}

console.log(fibonacciMemo(50)); // instantâneo — a versão sem memoização travaria aqui
```

Com memoização, Fibonacci vira `O(n)` — cada valor de 0 a n é calculado **uma única vez**. Essa técnica (trocar tempo de processamento por memória de cache) é chamada de **programação dinâmica** e reaparece em otimização de performance (curso de Engenharia de Software (Performance e Otimização)).

## 6. Dividir para conquistar (divide and conquer)

Estratégia geral: quebrar um problema grande em subproblemas menores e mais fáceis (que se resolvem da mesma forma, recursivamente), depois combinar os resultados. Busca binária e Merge Sort são exemplos clássicos. Já usamos essa ideia informalmente no módulo 01 (maior de três números → resolver em duas etapas de "maior de dois").

## Resumo do módulo

- Big O mede como um algoritmo escala conforme os dados crescem, não o tempo absoluto.
- O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ), do mais rápido ao mais lento em geral.
- Busca binária é O(log n), mas exige dados ordenados; busca linear é O(n), funciona sempre.
- Prefira `.sort()` nativo (O(n log n)) a implementações manuais em código de produção.
- Memoização troca tempo de recálculo por memória de cache, transformando recursão exponencial em linear.
