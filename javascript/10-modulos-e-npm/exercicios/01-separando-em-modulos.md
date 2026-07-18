# Exercício 01 — Separando código em módulos 🟢

## Enunciado

Pegue as funções `senhaEhValida` (módulo 06) e `formatarPreco` (módulo 06) e organize-as assim:

```
exercicio-01/
├── package.json       (com "type": "module")
├── validacoes.js       (exporta senhaEhValida)
├── formatacao.js       (exporta formatarPreco)
└── principal.js        (importa as duas e usa ambas)
```

`principal.js` deve chamar as duas funções e imprimir os resultados.

## Objetivo

Praticar a mecânica de `export`/`import` entre arquivos de verdade (não só ler o exemplo) — crie os arquivos, rode com `node principal.js` e confirme que funciona antes de seguir para o próximo exercício.
