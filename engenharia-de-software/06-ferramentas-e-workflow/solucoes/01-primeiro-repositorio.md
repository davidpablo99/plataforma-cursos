# Solução 01 — Seu primeiro repositório com branches

```bash
mkdir meu-primeiro-repo && cd meu-primeiro-repo
git init

echo "# Meu primeiro repositório" > README.md
git add README.md
git commit -m "Commit inicial"

git checkout -b adiciona-saudacao
```

`saudacao.js`:
```js
export function saudar(nome) {
  return `Olá, ${nome}!`;
}
```

```bash
git add saudacao.js
git commit -m "Adiciona função de saudação"

git checkout main   # (ou "master", dependendo da configuração do Git)
git merge adiciona-saudacao

git log --oneline --graph
```

## O que observar no `git log --oneline --graph`

Você deve ver dois commits em sequência na linha do tempo de `main`: o commit inicial e o commit da branch mesclada. Como não houve nenhuma mudança conflitante em `main` entre a criação da branch e o merge, o Git provavelmente fez um **fast-forward** (simplesmente "andou" o ponteiro de `main` para a frente, sem criar um commit de merge extra) — isso é normal e esperado neste cenário simples.
