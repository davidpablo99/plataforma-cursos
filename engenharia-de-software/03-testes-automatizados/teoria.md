# Módulo 03 — Testes automatizados

## Objetivo do módulo

Testar manualmente (rodando o programa e olhando se "parece certo") não escala: a cada mudança, seria preciso reconferir tudo de novo, à mão. Testes automatizados são código que **verifica seu próprio código**, permitindo mudar com confiança. Este módulo ensina a escrever testes com Jest, aplicando a testabilidade que a arquitetura do módulo 02 deste curso (Arquitetura de Software: injeção de dependência) viabiliza.

## 1. Por que testar

- **Confiança para mudar**: um teste que passa depois de uma refatoração confirma que o comportamento não quebrou.
- **Documentação viva**: um teste bem nomeado explica o que a função deveria fazer, sempre atualizado (diferente de um comentário, que pode ficar desatualizado).
- **Detecção precoce**: um bug pego por um teste automatizado antes do deploy é muito mais barato de corrigir do que um bug relatado por um usuário em produção.

## 2. Tipos de teste

| Tipo | O que verifica | Velocidade |
|---|---|---|
| **Unitário** | Uma função/classe isolada, sem dependências externas reais | Muito rápido |
| **Integração** | Várias partes funcionando juntas (ex: serviço + repositório real) | Médio |
| **Ponta a ponta (E2E)** | O sistema inteiro, simulando um usuário real (ex: clicar em botões) | Lento |

A recomendação clássica ("pirâmide de testes") é ter **muitos** testes unitários (rápidos, baratos), **alguns** de integração, e **poucos** E2E (lentos, caros de manter) — cada camada cobre o que a camada anterior não consegue sozinha.

## 3. Configurando Jest

```bash
npm install --save-dev jest
```

```json
// package.json
{
  "scripts": {
    "test": "jest"
  }
}
```

## 4. Estrutura básica de um teste

```js
// soma.js
export function somar(a, b) {
  return a + b;
}
```

```js
// soma.test.js
import { somar } from "./soma.js";

test("soma dois números positivos", () => {
  expect(somar(2, 3)).toBe(5);
});

test("soma com número negativo", () => {
  expect(somar(5, -3)).toBe(2);
});
```

- `test("descrição", () => {...})`: define um caso de teste (também pode ser `it`, sinônimo).
- `expect(valor).toBe(esperado)`: a "asserção" — compara o valor obtido com o esperado.
- Arquivos de teste seguem a convenção `nome.test.js` (Jest encontra automaticamente).

### Organizando com `describe`

```js
describe("calculadora", () => {
  test("soma", () => {
    expect(somar(2, 3)).toBe(5);
  });

  test("soma com zero", () => {
    expect(somar(5, 0)).toBe(5);
  });
});
```

`describe` agrupa testes relacionados — só organização, não afeta o resultado.

## 5. Principais matchers (asserções)

```js
expect(2 + 2).toBe(4);                      // igualdade exata (primitivos)
expect({ nome: "Ana" }).toEqual({ nome: "Ana" }); // igualdade "profunda" (objetos/arrays)
expect(null).toBeNull();
expect(undefined).toBeUndefined();
expect(true).toBeTruthy();                  // qualquer valor truthy (módulo 02)
expect(0).toBeFalsy();
expect([1, 2, 3]).toContain(2);
expect(5).toBeGreaterThan(3);
expect(() => { throw new Error("falhou"); }).toThrow("falhou"); // testando erros (módulo 08)
```

> Regra prática: `toBe` para primitivos (number, string, boolean); `toEqual` para objetos/arrays (compara o **conteúdo**, não a referência — lembra do módulo 05!).

## 6. Testando funções que lançam erro

```js
function dividir(a, b) {
  if (b === 0) throw new Error("Não é possível dividir por zero");
  return a / b;
}

test("lança erro ao dividir por zero", () => {
  expect(() => dividir(10, 0)).toThrow("Não é possível dividir por zero");
});
```

## 7. Testando código assíncrono

```js
async function buscarUsuario(id) {
  return { id, nome: "Ana" };
}

test("busca usuário por id", async () => {
  const usuario = await buscarUsuario(1);
  expect(usuario.nome).toBe("Ana");
});
```

## 8. Mocks — substituindo dependências reais por versões falsas

Retomando a injeção de dependência do módulo 02 deste curso (Arquitetura de Software): como a dependência é **recebida** de fora, em teste podemos injetar uma versão falsa (mock), controlando exatamente o que ela retorna:

```js
function criarProdutoServico(repositorio) {
  return {
    criar: (dados) => {
      if (!dados.nome) throw new Error("nome é obrigatório");
      return repositorio.adicionar(dados);
    },
  };
}

test("cria produto chamando o repositório", () => {
  const repositorioFalso = {
    adicionar: jest.fn((dados) => ({ id: 1, ...dados })), // jest.fn cria uma função "espiã"
  };
  const servico = criarProdutoServico(repositorioFalso);

  const resultado = servico.criar({ nome: "Caneta", preco: 2.5 });

  expect(resultado).toEqual({ id: 1, nome: "Caneta", preco: 2.5 });
  expect(repositorioFalso.adicionar).toHaveBeenCalledWith({ nome: "Caneta", preco: 2.5 });
});
```

`jest.fn()` cria uma **função espiã** (mock): ela registra como foi chamada (com quais argumentos, quantas vezes), sem precisar de um repositório/banco de dados real. Isso só é possível **porque** a dependência foi injetada, não criada dentro da função (módulo 02 deste curso (Arquitetura de Software)) — é a prova prática de por que essa arquitetura importa.

## 9. TDD (Test-Driven Development) — visão geral

Ciclo **Red → Green → Refactor**:
1. **Red**: escreva um teste para um comportamento que ainda não existe — ele falha (vermelho).
2. **Green**: escreva o código **mínimo** necessário para o teste passar (verde).
3. **Refactor**: com o teste passando como "rede de segurança", melhore o código (nomes, estrutura) sem mudar o comportamento.

TDD não é obrigatório em todo projeto, mas o ciclo Red-Green-Refactor é uma disciplina útil mesmo escrevendo testes depois do código — força pensar no comportamento esperado antes dos detalhes de implementação.

## 10. Cobertura de testes (coverage)

```bash
npx jest --coverage
```

Gera um relatório de quais linhas/branches do código foram executadas pelos testes. **Cobertura alta não significa qualidade alta** — é possível ter 100% de cobertura com testes que não verificam nada de útil (`expect(true).toBe(true)`). Use coverage para **encontrar código sem nenhum teste**, não como meta em si mesma.

## Resumo do módulo

- Testes automatizados dão confiança para mudar código sem quebrar o que já funcionava.
- Pirâmide de testes: muitos unitários, alguns de integração, poucos E2E.
- Jest: `test`/`describe`, `expect().toBe()/.toEqual()/.toThrow()`, suporte nativo a `async/await`.
- `jest.fn()` cria mocks — só é fácil de usar graças à injeção de dependência (módulo 02 deste curso (Arquitetura de Software)).
- TDD: Red (teste falha) → Green (código mínimo passa) → Refactor (melhora com segurança).
- Cobertura de testes é uma ferramenta de diagnóstico, não uma meta a ser maximizada cegamente.
