# Roteiro de aula — Módulo 01: Padrões de projeto

**Duração estimada:** 3-4 horas no total — fortemente recomendado dividir em **4 vídeos**, um por bloco abaixo (criacionais, estruturais, comportamentais parte 1, comportamentais parte 2).

## Gancho de abertura (1 min, no primeiro vídeo da série)
"Você já usou vários desses padrões sem saber o nome — hoje colocamos nome no que já foi visto (closures, `addEventListener`, middlewares do Express) e cobrimos o catálogo clássico completo, os 23 padrões do 'Gang of Four', adaptados para JavaScript."

## Aviso para gravar logo no início
Deixe claro que o objetivo é **reconhecer o problema** que cada padrão resolve, não decorar a implementação de cor nem aplicar todos em todo projeto — padrão usado sem necessidade real é over-engineering (retomado no módulo 02 deste curso (Arquitetura de Software)).

---

## Vídeo 1 — Padrões Criacionais (45-55 min)

1. **(3 min)** As três categorias (teoria.md, seção 1) — mapa geral do módulo antes de entrar em código.
2. **(8 min)** Module Pattern — construir `contadorModulo`, reconectar com closures (módulo 04) e comparar com classe de campo privado (módulo 07).
3. **(8 min)** Singleton — construir `Configuracao`, mostrar `config1 === config2`, discutir o risco de estado global oculto.
4. **(8 min)** Factory Method — construir `criarNotificacao`, discutir por que isso facilita adicionar um terceiro tipo sem mudar quem já usa a fábrica.
5. **(8 min)** Abstract Factory — construir as fábricas de tema claro/escuro, destacando a diferença para o Factory Method (família inteira vs um único objeto).
6. **(8 min)** Builder — construir `RequisicaoHttpBuilder`, reforçando o encadeamento (`return this`) e comparando com `.filter().map()` do módulo 05.
7. **(8 min)** Prototype — construir `criarInimigo` com `structuredClone`, discutir quando clonar é mais barato que criar do zero.

## Vídeo 2 — Padrões Estruturais (50-60 min)

1. **(8 min)** Adapter — construir `AdaptadorGatewayAntigo`, motivando com uma biblioteca de terceiros cuja interface não bate com o resto do código.
2. **(8 min)** Facade — construir `ImportadorDeArquivo`, reconectando com o controller de uma API (curso Fullstack (Node.js e Backend)) como Facade da camada de serviço.
3. **(6 min)** Decorator — construir `comLog`, reforçar que a função original nunca é alterada.
4. **(10 min)** Proxy — construir o `usuarioProtegido` com `new Proxy`, mostrando `get`/`set` interceptando acesso. Mencionar o uso em frameworks reativos (Vue 3).
5. **(8 min)** Composite — construir `Arquivo`/`Pasta`, desenhando a árvore no quadro (reconectar com curso de Ciência da Computação (Estruturas de Dados Avançadas)).
6. **(6 min)** Bridge — construir formas × renderizadores, discutindo o crescimento combinatório sem o Bridge.
7. **(6 min)** Flyweight — construir o cache de texturas, reconectando com memória/performance (módulo 04 deste curso (Performance e Otimização)).

## Vídeo 3 — Padrões Comportamentais, parte 1 (50-60 min)

1. **(6 min)** Strategy — reconectar diretamente com a calculadora do módulo 04.
2. **(10 min)** Observer — construir `EmissorDeEventos`, reconectar explicitamente com `addEventListener` do módulo 11.
3. **(10 min)** Command — construir `ComandoAdicionarItem` com undo, reconectando com a Pilha do curso de Ciência da Computação (Estruturas de Dados Avançadas).
4. **(12 min)** Iterator — construir `ColecaoDePaginas` com `[Symbol.iterator]`, mostrando que `for...of` e spread passam a funcionar "de graça". Reforçar que isso é o que já acontece nativamente com array/Map/Set.
5. **(10 min)** State — construir a máquina de estados do `Pedido`, comparando com a alternativa de um `switch` gigante.

## Vídeo 4 — Padrões Comportamentais, parte 2 (50-60 min)

1. **(8 min)** Template Method — construir `ProcessadorDeRelatorio`/`RelatorioDeVendas`, comparando com herança comum (módulo 07).
2. **(10 min)** Chain of Responsibility — construir a cadeia de handlers, reconectando EXPLICITAMENTE com os middlewares do Express (curso Fullstack (Node.js e Backend)) — mostrar os dois lado a lado.
3. **(8 min)** Mediator — construir `TorreDeControle`, discutindo redução de acoplamento (módulo 02 deste curso (Arquitetura de Software)).
4. **(8 min)** Memento — construir o `Editor` com checkpoint/restaurar, comparando com Command (quando usar cada um).
5. **(8 min)** Visitor — construir o exemplo de formas geométricas, discutindo por que é menos comum em JS do que em Java/C#.
6. **(6 min)** Interpreter — construir o interpretador simples de expressões, mencionando que na prática a maioria dos times usa uma biblioteca de parsing pronta.

## Atividade prática em aula (ao final da série)
Pedir para o aluno usar o padrão Observer para criar um sistema simples de "carrinho de compras" que emite um evento `itemAdicionado`, e depois estender com Command (undo de item adicionado) e Memento (checkpoint do carrinho inteiro) — combinando três padrões comportamentais no mesmo exercício.

## Encerramento da série
Avisar que esses padrões não são "regras obrigatórias" — são ferramentas para problemas específicos, e usá-los sem necessidade real (over-engineering) é tão problemático quanto não conhecê-los. O módulo 02 deste curso (Arquitetura de Software) vai mostrar onde esses padrões se encaixam numa estrutura de projeto maior.

## Pontos de atenção para gravação
- Insistir na conexão com módulos anteriores e seguintes (closures, `addEventListener`, `for...of`, middlewares do Express, pilha) — o objetivo é mostrar que os padrões já estavam "escondidos" no que foi ensinado, não introduzir 22 conceitos isolados.
- Deixar claro, especialmente em Visitor e Interpreter, que a "tradução direta" do padrão clássico (nascido em Java/C++) para JS às vezes é mais simples graças a first-class functions (módulo 04) — vale mostrar isso explicitamente.
- Singleton, Bridge e Flyweight merecem o aviso de "use quando o problema realmente aparecer" com mais ênfase — são os que mais tentam ser aplicados sem necessidade real.
