# Módulo 02 — Arquitetura de software

## Objetivo do módulo

Até aqui aprendemos a escrever código que **funciona**. Arquitetura é sobre escrever código que **continua fácil de mudar** daqui a 6 meses, com outras pessoas mexendo nele. Este módulo reúne os princípios que orientam como organizar um sistema real — a diferença entre um script e um produto de software sustentável.

## 1. Acoplamento e coesão

- **Coesão**: o quanto as partes de um módulo/classe/função "pertencem" umas às outras. Alta coesão = uma função de validação de email só faz validação de email, nada mais.
- **Acoplamento**: o quanto uma parte do código depende dos detalhes internos de outra. Baixo acoplamento = eu consigo trocar a implementação de um módulo sem quebrar quem o usa.

**Objetivo geral de qualquer arquitetura: alta coesão, baixo acoplamento.** Módulos focados (coesos) que se comunicam por interfaces simples (baixo acoplamento), sem conhecer os detalhes internos uns dos outros.

```js
// Baixa coesão: essa função faz 3 coisas não relacionadas
function processarPedido(pedido) {
  // 1. valida
  if (!pedido.itens.length) throw new Error("Pedido vazio");
  // 2. calcula total
  const total = pedido.itens.reduce((acc, item) => acc + item.preco, 0);
  // 3. envia email
  console.log(`Enviando email de confirmação para ${pedido.cliente}`);
  return total;
}

// Alta coesão: cada função faz uma coisa, e "processarPedido" as orquestra
function validarPedido(pedido) {
  if (!pedido.itens.length) throw new Error("Pedido vazio");
}
function calcularTotal(pedido) {
  return pedido.itens.reduce((acc, item) => acc + item.preco, 0);
}
function enviarConfirmacao(pedido) {
  console.log(`Enviando email de confirmação para ${pedido.cliente}`);
}
function processarPedido(pedido) {
  validarPedido(pedido);
  const total = calcularTotal(pedido);
  enviarConfirmacao(pedido);
  return total;
}
```

## 2. Os princípios SOLID (adaptados para JavaScript)

**S — Single Responsibility Principle (responsabilidade única)**
Cada módulo/classe deve ter **um** motivo para mudar. Se uma classe `Usuario` cuida de validação, persistência em banco E envio de email, qualquer mudança em qualquer uma dessas áreas força mexer na mesma classe.

**O — Open/Closed Principle (aberto para extensão, fechado para modificação)**
Deve ser possível **adicionar** comportamento novo sem **alterar** código já existente e testado. O padrão Strategy (módulo 01 deste curso (Padrões de Projeto)) é um exemplo direto: adicionar uma nova estratégia de desconto não exige tocar em `calcularPrecoFinal`.

**L — Liskov Substitution Principle (substituição de Liskov)**
Uma subclasse deve poder substituir sua classe pai sem quebrar o comportamento esperado. Se `Quadrado extends Retangulo` mas mudar a largura também muda a altura (quebrando a expectativa de quem usa um `Retangulo` normal), a herança viola esse princípio — é um sinal de que a modelagem está errada.

**I — Interface Segregation Principle (segregação de interfaces)**
Prefira várias interfaces pequenas e específicas a uma grande e genérica. Em JS (sem interfaces formais), isso se traduz em: não force um objeto a implementar métodos que ele nunca vai usar.

**D — Dependency Inversion Principle (inversão de dependência)**
Módulos de alto nível não devem depender de detalhes de baixo nível — ambos devem depender de abstrações. Na prática em JS: uma função que processa pedidos não deveria criar sua própria conexão de banco de dados diretamente; ela deveria **receber** essa dependência de fora.

```js
// Violando inversão de dependência: processarPagamento está "preso" ao Stripe
function processarPagamento(valor) {
  return StripeAPI.cobrar(valor); // acoplado diretamente a uma biblioteca específica
}

// Aplicando inversão de dependência: a dependência é INJETADA de fora
function processarPagamento(valor, gatewayDePagamento) {
  return gatewayDePagamento.cobrar(valor);
}

processarPagamento(100, stripeGateway);
processarPagamento(100, paypalGateway); // trocar o provedor não exige mudar processarPagamento
```

Essa técnica — passar dependências como parâmetro em vez de criá-las/importá-las diretamente dentro da função — é chamada de **injeção de dependência**, e é o que torna código testável (módulo 03 deste curso (Testes Automatizados)): em teste, você injeta um "gateway falso" em vez do real.

## 3. Separação em camadas (Layered Architecture)

Organizar o código em camadas com responsabilidades bem definidas, onde cada camada só conhece a camada logo abaixo dela:

```
Camada de apresentação (rotas HTTP, DOM, CLI)
        ↓ chama
Camada de aplicação/serviço (regras de negócio, orquestração)
        ↓ chama
Camada de acesso a dados (banco de dados, arquivos, APIs externas)
```

```js
// Camada de dados: só sabe buscar/salvar, não sabe de regra de negócio
class UsuarioRepositorio {
  async buscarPorId(id) { /* consulta ao banco */ }
  async salvar(usuario) { /* grava no banco */ }
}

// Camada de serviço: regra de negócio, não sabe COMO os dados são persistidos
class UsuarioServico {
  constructor(repositorio) {
    this.repositorio = repositorio; // injeção de dependência
  }

  async ativarConta(id) {
    const usuario = await this.repositorio.buscarPorId(id);
    if (!usuario) throw new Error("Usuário não encontrado");
    usuario.ativo = true;
    await this.repositorio.salvar(usuario);
    return usuario;
  }
}

// Camada de apresentação (ex: uma rota HTTP, curso Fullstack (Node.js e Backend)): só traduz requisição/resposta
// app.post('/usuarios/:id/ativar', (req, res) => { ... usa UsuarioServico ... })
```

## 4. MVC (Model-View-Controller)

Um padrão de camadas específico, muito comum em back-end:
- **Model**: os dados e as regras de negócio sobre eles (equivalente à camada de serviço/dados acima).
- **View**: o que é exibido ao usuário (HTML renderizado, JSON de resposta).
- **Controller**: recebe a requisição, chama o Model, decide qual View retornar.

```
Requisição HTTP → Controller → Model (busca/processa dados) → Controller escolhe → View (resposta)
```

## 5. Clean Architecture (visão geral)

Ideia central: as **regras de negócio** (o que o sistema faz de mais importante) não devem depender de detalhes técnicos (qual banco de dados, qual framework web, qual biblioteca de HTTP). As dependências devem apontar sempre "para dentro", em direção às regras de negócio — nunca o contrário.

```
   [ Frameworks e ferramentas externas (Express, banco de dados) ]
                          ↓ depende de
   [ Casos de uso da aplicação (regras de negócio específicas) ]
                          ↓ depende de
   [ Entidades (regras de negócio centrais, independentes de tudo) ]
```

Na prática, isso significa: se você trocar o banco de dados de PostgreSQL para MongoDB, ou o framework web de Express para Fastify, as regras de negócio centrais **não deveriam precisar mudar uma linha**. Isso é viabilizado justamente pela inversão de dependência (seção 2).

## 6. Organizando pastas por funcionalidade vs por tipo técnico

```
# Por tipo técnico (comum em projetos pequenos, mas escala mal)      # Por funcionalidade/domínio (escala melhor)
src/                                                                   src/
├── controllers/                                                      ├── usuarios/
│   ├── usuarioController.js                                          │   ├── usuarioController.js
│   └── produtoController.js                                          │   ├── usuarioServico.js
├── services/                                                         │   └── usuarioRepositorio.js
│   ├── usuarioServico.js                                             └── produtos/
│   └── produtoServico.js                                                  ├── produtoController.js
└── repositories/                                                          ├── produtoServico.js
    ├── usuarioRepositorio.js                                              └── produtoRepositorio.js
    └── produtoRepositorio.js
```

Organizar por **funcionalidade** (tudo relacionado a "usuários" numa pasta) tende a escalar melhor que por **tipo técnico** (todos os controllers juntos, não importa o domínio) — ao mexer em uma funcionalidade, os arquivos relevantes estão próximos, não espalhados em pastas diferentes.

## Resumo do módulo

- Busque alta coesão (cada parte faz uma coisa) e baixo acoplamento (partes não conhecem detalhes internas umas das outras).
- SOLID é um conjunto de princípios para guiar decisões de design, não regras absolutas — aplique com julgamento.
- Injeção de dependência: receba dependências de fora em vez de criá-las internamente — essencial para testabilidade.
- Camadas (apresentação → aplicação → dados) separam "o que o sistema faz" de "como ele faz tecnicamente".
- Clean Architecture: regras de negócio no centro, independentes de framework/banco — dependências sempre apontam para dentro.
- Organizar pastas por funcionalidade/domínio tende a escalar melhor que por tipo técnico.
