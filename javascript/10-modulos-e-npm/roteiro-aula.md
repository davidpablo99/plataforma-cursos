# Roteiro de aula — Módulo 10: Módulos e ecossistema npm

**Duração estimada:** 45–55 min

## Gancho de abertura (1 min)
"Até agora tudo em um arquivo só. Hoje aprendemos a dividir o código em vários arquivos organizados, e a usar bibliotecas prontas feitas por outras pessoas."

## Blocos da aula

1. **(4 min)** Por que dividir em módulos — mostrar um arquivo grande "bagunçado" como contraste.
2. **(8 min)** ES Modules — criar `matematica.js` com export nomeado e default, importar em `principal.js`, rodar ao vivo.
3. **(5 min)** CommonJS — mostrar rapidamente `require`/`module.exports`, explicando que é o padrão antigo (ainda comum em código legado).
4. **(6 min)** `npm init`, instalar uma biblioteca real (ex: `lodash` ou `dayjs`) e usá-la ao vivo.
5. **(6 min)** Ler o `package.json` gerado — `dependencies` vs `devDependencies` vs `scripts`.
6. **(5 min)** Versionamento semântico — explicar `^`/`~` com exemplos concretos.
7. **(4 min)** `node_modules` e `package-lock.json` — por que um vai pro `.gitignore` e o outro não.
8. **(6 min)** Organizar um projeto pequeno em pastas (`src/`, subpastas por responsabilidade) — montar ao vivo com 2-3 arquivos.

## Atividade prática em aula
Pedir para o aluno pegar a classe `Produto` e `Biblioteca` do módulo 07 e separá-las em arquivos diferentes (`produto.js`, `biblioteca.js`), importando uma na outra.

## Encerramento
Avisar que a partir do curso Fullstack (Node.js e Backend: Node/backend) essa organização em múltiplos arquivos vai virar padrão, e que o curso de Engenharia de Software (Arquitetura de Software) vai aprofundar COMO organizar essas pastas de forma escalável.

## Pontos de atenção para gravação
- Rodar `npm install` ao vivo e mostrar a pasta `node_modules` sendo criada — muitos iniciantes nunca "viram" isso acontecer.
- Reforçar bem a diferença entre `dependencies` e `devDependencies` — é uma dúvida recorrente.
