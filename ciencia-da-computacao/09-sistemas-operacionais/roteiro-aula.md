# Roteiro de aula — Módulo 09: Sistemas Operacionais

**Duração estimada:** 120–150 min — módulo denso, **recomenda-se dividir em 3 vídeos** seguindo os blocos de conteúdo abaixo (vídeo 1: blocos 1-3; vídeo 2: blocos 4-6; vídeo 3: blocos 7-9), assim como o módulo 01 de Engenharia de Software (Padrões de Projeto).

## Gancho de abertura (1 min)
"Todo `node arquivo.js` que você já rodou passou por um processo criado pelo sistema operacional, com memória alocada por ele e permissão de acesso a arquivo checada por ele. Hoje abrimos essa caixa-preta — e a ferramenta que usamos para isso é o terminal."

## Blocos da aula

1. **(8 min)** O que faz um SO — kernel, modo usuário x modo kernel, e por que o shell é a "porta de entrada" para tudo isso. Abrir um terminal ao vivo, mostrar o prompt, explicar `pwd`/`ls`/`cd`.
2. **(12 min)** Sistema de arquivos e permissões — navegar pastas ao vivo, criar/copiar/mover/remover arquivos, rodar `ls -la` e decifrar uma linha de permissão (`-rwxr-xr--`) letra por letra, mudar com `chmod` (forma simbólica e numérica).
3. **(6 min)** Reforçar `rm -r` como operação destrutiva e sem lixeira — mostrar (com cuidado, numa pasta de teste) o que acontece e por que sempre conferir o caminho antes.
4. **(12 min)** Processos — `ps aux`, `top` ao vivo mostrando PID/%CPU/%MEM, rodar um processo em background com `&`, `jobs`, `fg`, matar com `kill` e `kill -9`, mostrar a diferença entre `Ctrl+C` e `Ctrl+Z`.
5. **(8 min)** Escalonamento de CPU — `uptime` e o load average, `nice`/`renice` ao vivo, reconectar com "por que o computador não trava com 200 processos abertos e 4 núcleos".
6. **(10 min)** Concorrência — disparar duas tarefas em background (`node tarefa-a.js &` e `node tarefa-b.js &`) e usar `wait`; explicar condição de corrida e deadlock com a analogia do cruzamento de carros.
7. **(6 min)** Memória virtual — `free -h`, `vmstat 1` ao vivo, explicar swap e o OOM Killer.
8. **(12 min)** Redirecionamento e pipes — construir ao vivo uma pipeline (`ps aux | grep node | wc -l`), mostrar `>`, `>>`, `2>`; fechar com uma chamada rápida de `strace -c` para "ver" uma syscall acontecendo.
9. **(14 min)** Scripting Bash — escrever um script do zero ao vivo: shebang, variável, `if`/`for`, função, `$?`; rodar com `chmod +x` + `./script.sh`.

## Atividade prática em aula
Pedir para o aluno escrever um script `backup.sh` que recebe uma pasta como argumento (`$1`), cria uma cópia com `cp -r` dentro de uma pasta `backups/` com a data no nome (`date +%Y-%m-%d`), e imprime uma mensagem de sucesso ou erro conforme o `$?` do `cp`.

## Encerramento
Fechar reforçando que shell e scripting Bash não são "só para SO" — é a mesma ferramenta usada em CI/CD (Engenharia de Software, módulo 13 — DevOps), em pipelines do GitHub Actions (módulo 06 — Ferramentas e Workflow) e em deploy na nuvem (Fullstack — Infraestrutura AWS). Dominar o terminal agora paga dividendos em praticamente todo módulo prático dali para frente.

## Pontos de atenção para gravação
- Rodar TUDO ao vivo no terminal — este é o módulo mais "mão na massa" do curso até aqui, texto sem terminal aberto perde o efeito.
- Ter uma pasta de testes descartável preparada antes de gravar os blocos 3 (`rm -r`) e 4 (`kill -9`), para não arriscar apagar/matar algo importante da máquina de gravação.
- Deixar claro que os comandos usam Bash em Linux/macOS — no Windows, recomendar WSL (Windows Subsystem for Linux) antes deste módulo, e avisar que PowerShell tem sintaxe diferente.
