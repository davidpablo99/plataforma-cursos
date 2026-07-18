# Módulo 05 — Clean code e boas práticas

## Objetivo do módulo

Código é lido muito mais vezes do que é escrito — por você mesmo daqui a 6 meses, por um colega de equipe, por quem for dar manutenção. Este módulo consolida princípios de legibilidade que já apareceram espalhados nos módulos anteriores (nomenclatura, funções puras, coesão) num conjunto coeso de práticas.

## 1. Nomenclatura — o comentário mais barato é um bom nome

```js
// Ruim: nomes não dizem nada
function calc(a, b, t) {
  if (t === 1) return a + b;
  if (t === 2) return a - b;
}

// Bom: os nomes explicam a intenção, sem precisar de comentário
function calcular(valorA, valorB, tipoOperacao) {
  if (tipoOperacao === "soma") return valorA + valorB;
  if (tipoOperacao === "subtracao") return valorA - valorB;
}
```

Regras práticas:
- Nomes de função começam com verbo (`calcularTotal`, `validarEmail`, `buscarUsuario`).
- Nomes de variável booleana começam com `eh`/`tem`/`pode` (`ehValido`, `temEstoque`, `podeEditar`).
- Evite abreviações obscuras (`qtd` vs `quantidade` — a diferença de digitação não compensa a perda de clareza).
- Nomes mais longos e claros são preferíveis a nomes curtos e ambíguos — o autocomplete do editor torna o tamanho do nome irrelevante para digitação.

## 2. Funções pequenas, com um único nível de abstração

```js
// Ruim: uma função fazendo MUITAS coisas em níveis de abstração misturados
function processarPedido(pedido) {
  if (!pedido.itens || pedido.itens.length === 0) {
    throw new Error("Pedido vazio");
  }
  let total = 0;
  for (const item of pedido.itens) {
    total += item.preco * item.quantidade;
  }
  if (pedido.cupom) {
    total = total * (1 - pedido.cupom.percentualDesconto / 100);
  }
  console.log(`Pedido de ${pedido.cliente} processado: R$${total.toFixed(2)}`);
  return total;
}

// Bom: cada função conta uma parte da "história", no mesmo nível de abstração
function validarPedido(pedido) {
  if (!pedido.itens || pedido.itens.length === 0) {
    throw new Error("Pedido vazio");
  }
}

function calcularSubtotal(itens) {
  return itens.reduce((total, item) => total + item.preco * item.quantidade, 0);
}

function aplicarDesconto(valor, cupom) {
  if (!cupom) return valor;
  return valor * (1 - cupom.percentualDesconto / 100);
}

function processarPedido(pedido) {
  validarPedido(pedido);
  const subtotal = calcularSubtotal(pedido.itens);
  const total = aplicarDesconto(subtotal, pedido.cupom);
  console.log(`Pedido de ${pedido.cliente} processado: R$${total.toFixed(2)}`);
  return total;
}
```

Lendo `processarPedido` de cima a baixo, cada linha é um "título de capítulo" — se você quiser entender os detalhes de um passo específico, entra na função correspondente. Isso reaproveita diretamente coesão (módulo 02 deste curso (Arquitetura de Software)).

## 3. DRY (Don't Repeat Yourself) — com moderação

```js
// Repetição real, que vale a pena eliminar:
function validarNomeUsuario(nome) {
  if (!nome || nome.trim().length === 0) throw new Error("Nome é obrigatório");
}
function validarNomeProduto(nome) {
  if (!nome || nome.trim().length === 0) throw new Error("Nome é obrigatório");
}
// Melhor: uma função reutilizável
function validarCampoObrigatorio(valor, nomeDoCampo) {
  if (!valor || valor.trim().length === 0) {
    throw new Error(`${nomeDoCampo} é obrigatório`);
  }
}
```

> Cuidado com DRY em excesso: duas funções que **parecem** iguais hoje, mas representam conceitos de negócio diferentes, podem evoluir para coisas distintas amanhã. Forçar uma abstração compartilhada cedo demais (antes de ter certeza de que a duplicação é real) cria acoplamento artificial — às vezes, um pouco de repetição é mais barato de manter do que uma abstração errada. Regra prática: espere a **terceira** repetição antes de abstrair.

## 4. Comentários — o que vale a pena comentar

```js
// Ruim: comentário que só repete o que o código já diz
// incrementa o contador em 1
contador++;

// Bom: comentário explica o PORQUÊ, algo que o código sozinho não revela
// Usamos Math.max com 0 porque a API externa às vezes retorna estoque
// negativo por um bug conhecido no sistema legado (ticket JIRA-1234)
const estoqueSeguro = Math.max(0, estoqueRecebidoDaApi);
```

Se o comentário só descreve o que a linha faz, o código provavelmente poderia ter um nome melhor em vez do comentário. Comentários valiosos explicam decisões não óbvias, alertam sobre workarounds, ou documentam um "porquê" que não está no código.

## 5. Evitando efeitos colaterais inesperados

```js
// Perigoso: modifica o array recebido como argumento, "de surpresa" para quem chamou
function ordenarUsuarios(usuarios) {
  return usuarios.sort((a, b) => a.nome.localeCompare(b.nome)); // sort() muta o original!
}

// Seguro: não modifica o array original (reaproveitando imutabilidade, módulo 05)
function ordenarUsuarios(usuarios) {
  return [...usuarios].sort((a, b) => a.nome.localeCompare(b.nome));
}
```

Funções que recebem um objeto/array e o modificam "escondido" surpreendem quem chama — prefira sempre retornar uma nova cópia (função pura, módulo 04), a menos que a mutação seja o propósito explícito e documentado da função.

## 6. Guard clauses — reduzindo aninhamento

```js
// Aninhado, difícil de acompanhar visualmente
function processar(usuario) {
  if (usuario) {
    if (usuario.ativo) {
      if (usuario.permissoes.includes("admin")) {
        return "Acesso concedido";
      } else {
        return "Sem permissão";
      }
    } else {
      return "Usuário inativo";
    }
  } else {
    return "Usuário não encontrado";
  }
}

// Guard clauses: "sai cedo" nos casos excepcionais, deixando o caminho principal reto
function processar(usuario) {
  if (!usuario) return "Usuário não encontrado";
  if (!usuario.ativo) return "Usuário inativo";
  if (!usuario.permissoes.includes("admin")) return "Sem permissão";
  return "Acesso concedido";
}
```

## 7. Code smells comuns (sinais de que algo pode melhorar)

- **Função longa demais**: mais de ~20-30 linhas geralmente esconde múltiplas responsabilidades.
- **Muitos parâmetros**: mais de 3-4 parâmetros costuma indicar que deveriam virar um objeto (`function criar({ nome, email, idade })`).
- **Números/strings "mágicos"**: `if (status === 3)` — o que significa 3? Prefira uma constante nomeada (`if (status === STATUS_APROVADO)`).
- **Nomes genéricos**: `data`, `info`, `temp`, `handleClick2` — não comunicam intenção.
- **Comentários explicando código confuso**: geralmente é sinal de que o código deveria ser reescrito, não comentado.

## 8. Consistência de estilo

Escolher um estilo (aspas simples ou duplas, ponto e vírgula ou não, indentação de 2 ou 4 espaços) importa menos do que **manter consistência** no projeto inteiro. Ferramentas automatizam isso (ESLint/Prettier, módulo 06 deste curso (Ferramentas e Workflow)) — deixando de ser uma decisão manual repetida em cada arquivo.

## Resumo do módulo

- Bons nomes eliminam a necessidade da maioria dos comentários.
- Funções pequenas, com um nível de abstração por vez, contam uma "história" legível de cima a baixo.
- DRY é útil, mas espere a repetição se confirmar (regra dos 3) antes de abstrair.
- Comente o porquê, não o quê; se o comentário só repete o código, o código precisa de um nome melhor.
- Evite mutar dados recebidos "de surpresa" — prefira retornar cópias (funções puras).
- Guard clauses reduzem aninhamento e deixam o caminho principal do código mais reto.
- Code smells (função longa, muitos parâmetros, números mágicos) são sinais de refatoração necessária.
