# Módulo 01 — Lógica de programação

## Objetivo do módulo

Antes de aprender a *sintaxe* do JavaScript, o aluno precisa aprender a **pensar como um programador**. A sintaxe é só a forma de "escrever" o raciocínio numa linguagem que o computador entende — se o raciocínio não existir, nenhuma sintaxe resolve. Este módulo constrói esse raciocínio sem depender de código.

## 1. O que é um algoritmo

Um **algoritmo** é uma sequência finita e ordenada de passos para resolver um problema. Não precisa de computador para existir: uma receita de bolo é um algoritmo, um manual de montagem de móvel é um algoritmo, o caminho que você segue para trocar um pneu é um algoritmo.

Características de um bom algoritmo:
- **Finito**: tem começo, meio e fim (não roda para sempre, a não ser que seja essa a intenção).
- **Preciso**: cada passo é claro, sem ambiguidade ("misture bem" é ambíguo; "misture por 2 minutos em velocidade média" não é).
- **Ordenado**: a ordem dos passos importa.
- **Tem entradas e saídas**: recebe informações (ingredientes) e produz um resultado (o bolo).

### Exemplo do dia a dia: "fazer café"

1. Colocar água no reservatório.
2. Colocar pó de café no filtro.
3. Ligar a cafeteira.
4. Esperar a água passar.
5. Servir o café.

Isso já é um algoritmo — sequência ordenada, passos precisos, entrada (água, pó) e saída (café pronto).

## 2. Pseudocódigo

**Pseudocódigo** é uma forma de escrever algoritmos numa linguagem próxima do português (ou inglês), sem se preocupar com a sintaxe exata de nenhuma linguagem de programação. É uma ponte entre "pensar" e "codificar".

Exemplo — algoritmo para saber se um número é par ou ímpar:

```
INÍCIO
  LER número
  SE número dividido por 2 tiver resto 0 ENTÃO
    ESCREVER "par"
  SENÃO
    ESCREVER "ímpar"
  FIM SE
FIM
```

Repare: não importa se isso vai virar JavaScript, Python ou Java depois — o raciocínio é o mesmo. É esse raciocínio que este módulo quer treinar.

## 3. Fluxograma

Um **fluxograma** é a representação visual de um algoritmo, usando formas padronizadas:

- **Óvalo**: início/fim.
- **Retângulo**: uma ação/processo.
- **Losango**: uma decisão (pergunta com resposta sim/não).
- **Setas**: indicam a ordem do fluxo.

Fluxograma do exemplo par/ímpar:

```
   (Início)
       |
       v
[ Ler o número ]
       |
       v
 < número % 2 == 0 ? >
   /            \
 sim             não
  |                |
  v                v
[Escrever "par"] [Escrever "ímpar"]
       \            /
        v          v
         (Fim)
```

Na aula, vale desenhar isso à mão ou numa ferramenta simples (ex: draw.io, excalidraw) para reforçar visualmente.

## 4. Os três pilares de qualquer algoritmo

Todo algoritmo, por mais complexo que seja, é construído a partir de apenas três estruturas:

1. **Sequência**: passos executados um após o outro, na ordem escrita.
2. **Decisão (seleção)**: escolher um caminho baseado em uma condição (SE... ENTÃO... SENÃO).
3. **Repetição (iteração)**: repetir um bloco de passos enquanto uma condição for verdadeira.

Esses três pilares são universais — existem em português estruturado, em JavaScript, em Python, em qualquer linguagem. Aprender a **identificá-los** num problema é o que chamamos de "lógica de programação". A sintaxe (módulos 02 a 04) é só a forma de escrever isso em JS.

## 5. Variáveis (o conceito, antes da sintaxe)

Uma variável é uma "caixa com nome" que guarda um valor para ser usado depois. Analogia: uma gaveta etiquetada "idade" guarda o número 25 dentro. Você pode:
- Guardar um valor na gaveta (atribuir).
- Ler o que está na gaveta (usar o valor).
- Trocar o que está na gaveta por outro valor (reatribuir).

Isso é 100% conceitual aqui — a sintaxe exata do JS (`let idade = 25`) vem no módulo 02.

## 6. Decompondo problemas (pensamento computacional)

A habilidade mais importante de um programador não é decorar sintaxe, é **quebrar um problema grande em passos pequenos e claros**. Técnica prática, em 4 passos:

1. **Entenda o problema**: qual é a entrada? Qual é a saída esperada? Existem casos especiais (números negativos, lista vazia, texto em branco)?
2. **Resolva "na mão" primeiro**: pegue um exemplo concreto e resolva você mesmo, no papel, prestando atenção em *como* você chegou na resposta.
3. **Escreva em pseudocódigo**: transforme o que você fez "na mão" em passos precisos e ordenados.
4. **Só então traduza para código**: a tradução para JS deve ser o passo mais fácil, se os 3 anteriores foram bem-feitos.

### Exemplo guiado: "somar todos os números de 1 até N"

1. **Entender**: entrada é um número N (ex: 5), saída é a soma de 1+2+3+4+5 = 15.
2. **Resolver na mão**: para N=5, eu fui somando 1, depois +2 (=3), depois +3 (=6), depois +4 (=10), depois +5 (=15). Percebo que preciso de um "total" que vai acumulando.
3. **Pseudocódigo**:
```
INÍCIO
  LER N
  total ← 0
  PARA cada número de 1 até N FAÇA
    total ← total + número
  FIM PARA
  ESCREVER total
FIM
```
4. **Código** (adiantando um pouco, sem se preocupar em entender 100% da sintaxe ainda):
```js
let total = 0;
for (let numero = 1; numero <= 5; numero++) {
  total = total + numero;
}
console.log(total); // 15
```

Note que o pseudocódigo e o código fazem **exatamente a mesma coisa** — o código só usa uma sintaxe mais rígida.

## 7. Testes de mesa

**Teste de mesa** é simular a execução do algoritmo manualmente, linha por linha, anotando o valor de cada variável a cada passo. É a ferramenta mais poderosa para achar erros de lógica antes mesmo de rodar o código.

Exemplo de tabela de teste de mesa para o algoritmo de soma (N=3):

| Passo | número | total |
|---|---|---|
| início | - | 0 |
| iteração 1 | 1 | 1 |
| iteração 2 | 2 | 3 |
| iteração 3 | 3 | 6 |
| fim | - | resultado: 6 |

Essa técnica será usada constantemente nos próximos módulos para depurar loops e condicionais.

## Resumo do módulo

- Algoritmo = sequência de passos para resolver um problema.
- Pseudocódigo e fluxograma são formas de representar o algoritmo antes do código.
- Todo algoritmo é feito de sequência, decisão e repetição.
- Pense no problema → resolva na mão → escreva em pseudocódigo → só depois codifique.
- Teste de mesa é a ferramenta para validar (ou depurar) o raciocínio.
