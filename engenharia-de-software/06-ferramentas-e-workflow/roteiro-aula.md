# Roteiro de aula — Módulo 06: Ferramentas e workflow

**Duração estimada:** 70–85 min

## Gancho de abertura (1 min)
"Escrever código é só parte do trabalho. Hoje vemos as ferramentas que envolvem esse código: versionamento, qualidade automática e publicação — o que separa um projeto pessoal de um projeto de equipe."

## Blocos da aula

1. **(10 min)** Git básico — `init`, `add`, `commit`, `log`, ao vivo, com um repositório de exemplo.
2. **(8 min)** Branches — criar uma branch, fazer uma mudança, dar merge, mostrar o histórico.
3. **(8 min)** GitHub — criar um repositório remoto, `push`, mostrar a interface do GitHub.
4. **(6 min)** Pull Requests — abrir um PR de exemplo, mostrar como o code review acontece na prática.
5. **(4 min)** `.gitignore` — mostrar por que `node_modules` e `.env` nunca são versionados.
6. **(8 min)** ESLint — instalar, configurar, provocar um erro de propósito (`==`, variável não usada) e ver o linter apontar.
7. **(5 min)** Prettier — formatar um arquivo bagunçado ao vivo.
8. **(10 min)** Vite — criar um projeto novo, rodar `dev` e `build`, mostrar a pasta `dist/` gerada.
9. **(8 min)** CI com GitHub Actions — mostrar o arquivo de workflow rodando automaticamente após um push (se possível, com um repositório de demonstração já configurado).

## Atividade prática em aula
Pedir para o aluno inicializar um repositório Git para o projeto que vem construindo ao longo do curso, configurar ESLint + Prettier, e fazer o primeiro commit com uma mensagem clara.

## Encerramento
Avisar que o curso Fullstack (Projeto Integrador: projeto final) vai exigir usar Git desde o commit inicial, e que essas ferramentas (lint, testes, CI) devem acompanhar o projeto final construído ali.

## Pontos de atenção para gravação
- Se possível, ter uma conta de demonstração no GitHub já preparada para mostrar Pull Request e Actions funcionando de verdade, não só em teoria.
- Reforçar a mensagem de commit como comunicação para o time (e para você mesmo no futuro) — não é só burocracia.
