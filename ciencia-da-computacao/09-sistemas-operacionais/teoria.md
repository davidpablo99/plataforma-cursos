# Módulo 09 — Sistemas Operacionais

## Objetivo do módulo

Como o sistema operacional gerencia processos, memória e arquivos — a camada entre hardware e aplicação. Diferente dos módulos anteriores (que usam JavaScript como veículo), aqui o veículo é o **shell** (Bash): é através dele que processos, memória e arquivos deixam de ser conceito abstrato de livro e viram algo que o aluno digita, vê rodando e consegue matar com `Ctrl+C` quando quebra. Ao final do módulo o aluno lê e escreve comandos e scripts Bash com confiança — habilidade que reaparece em Engenharia de Software (módulo 06 — Ferramentas e Workflow, módulo 13 — DevOps) e em Fullstack (infraestrutura AWS).

## 1. O que faz um sistema operacional

O sistema operacional é o programa que fica entre o hardware e todo o resto: gerencia **quais processos rodam e quando** (escalonamento de CPU), **quem pode usar qual pedaço de memória** (gerência de memória), **onde os arquivos ficam guardados** (sistema de arquivos) e **como programas pedem esses recursos** (chamadas de sistema). Ele roda em **modo kernel** (acesso irrestrito ao hardware); os programas que você abre — navegador, editor, o próprio shell — rodam em **modo usuário** (acesso restrito, precisam pedir ao kernel para fazer qualquer coisa sensível, como ler um arquivo ou abrir uma conexão de rede).

O **shell** é o programa que faz a ponte entre você e o sistema operacional: um interpretador de comandos que lê o que você digita, interpreta e pede ao kernel para executar. **Bash** (Bourne Again SHell) é o shell mais usado em Linux e macOS, e é o que este módulo usa — os mesmos conceitos (processos, arquivos, permissões) valem para qualquer sistema operacional, só a sintaxe do shell muda.

## 2. Primeiros passos no terminal

O **terminal** é a janela onde você digita; o **shell** (Bash) é o programa que roda dentro dela e interpreta o que você digita. O prompt (`usuario@maquina:~$`) mostra onde você está — o `~` é um atalho para o diretório *home* do usuário.

```bash
pwd                 # "print working directory" — mostra em qual pasta você está agora
ls                   # lista o conteúdo da pasta atual
ls -la               # -l = formato detalhado (permissões, dono, tamanho, data); -a = mostra arquivos ocultos (começam com ".")
cd caminho/da/pasta  # muda de pasta ("change directory")
cd ..                # sobe um nível
cd ~                 # volta para o diretório home
man ls               # abre o manual do comando "ls" (funciona para quase todo comando) — "q" para sair
```

> Todo comando de terminal é, por baixo dos panos, um programa executável que o shell localiza e roda — `ls` não é "mágica do shell", é um binário em `/bin/ls` (ou similar) que o shell encontra através da variável de ambiente `PATH`.

## 3. Sistema de arquivos e permissões

Tudo no Linux é organizado numa árvore única a partir da raiz `/` (diferente do "C:\", "D:\" do Windows). Caminhos **absolutos** começam em `/` (ex: `/home/aluno/curso`); caminhos **relativos** partem de onde você está (ex: `../outra-pasta`).

```bash
mkdir projeto              # cria uma pasta
touch arquivo.txt          # cria um arquivo vazio (ou atualiza a data de um existente)
cp origem.txt destino.txt  # copia
mv nome-antigo.txt novo.txt  # move OU renomeia (é o mesmo comando)
rm arquivo.txt              # remove um arquivo — SEM lixeira, é definitivo
rm -r pasta/                # remove uma pasta e tudo dentro dela, recursivamente
cat arquivo.txt              # mostra o conteúdo inteiro do arquivo no terminal
```

`ls -la` mostra uma coluna como `-rwxr-xr--` para cada arquivo — isso é a **permissão**: o primeiro caractere diz o tipo (`-` arquivo, `d` diretório), e os 9 seguintes são 3 grupos de `rwx` (leitura, escrita, execução) para **dono**, **grupo** e **outros**, respectivamente.

```bash
chmod +x script.sh        # adiciona permissão de EXECUÇÃO para todos
chmod 755 script.sh       # forma numérica: dono=7(rwx), grupo=5(r-x), outros=5(r-x) — soma 4(r)+2(w)+1(x)
chmod u+w,g-w arquivo.txt # forma simbólica: adiciona escrita pro dono (u), remove escrita do grupo (g)
```

> `rm -rf /` (ou pior, `rm -rf /` com um espaço a mais tipo `rm -rf / algumacoisa`) é o exemplo clássico de comando destrutivo e irreversível — sempre confira o caminho antes de rodar `rm -r`, especialmente com `sudo`.

## 4. Processos e threads

Todo programa em execução é um **processo**, identificado por um número único, o **PID** (Process ID). Um processo pode ter várias **threads** — linhas de execução que compartilham a mesma memória do processo, rodando "ao mesmo tempo" (concorrência) dentro dele.

```bash
ps aux              # lista todos os processos rodando no sistema (usuário, PID, %CPU, %MEM, comando)
ps aux | grep node   # filtra a lista, mostrando só linhas com "node" (pipe "|", ver seção 8)
top                  # painel ao vivo dos processos, atualizado a cada segundo — "q" para sair
```

Quando você roda um comando, ele ocupa o terminal em **primeiro plano (foreground)** até terminar. Você pode mandar ele rodar em **segundo plano (background)** para continuar usando o terminal:

```bash
node servidor.js &   # o "&" no final manda rodar em background — o terminal libera na hora
jobs                  # lista os processos em background da sessão atual
fg %1                 # traz o job 1 de volta pro foreground
kill 12345             # pede (educadamente) para o processo de PID 12345 terminar (sinal SIGTERM)
kill -9 12345          # força o encerramento sem chance de "arrumar as coisas" (sinal SIGKILL) — último recurso
```

`Ctrl+C` no terminal envia o sinal `SIGINT` para o processo em foreground (pedido de interrupção); `Ctrl+Z` envia `SIGTSTP` (pausa o processo, que fica parado até um `fg` ou `bg`).

## 5. Escalonamento de CPU

Um computador tem um número limitado de núcleos de CPU, mas pode ter centenas de processos "rodando" ao mesmo tempo — o **escalonador** (scheduler) do kernel decide, muitas vezes por segundo, qual processo ganha a CPU em cada fatia de tempo (*time slice*), criando a ilusão de paralelismo mesmo com poucos núcleos. Processos podem ter prioridades diferentes: um valor de **nice** mais baixo (-20 a 19, padrão 0) dá mais prioridade ao processo.

```bash
nice -n 10 node tarefa-pesada.js   # inicia o processo já com prioridade mais baixa (mais "gentil" com os outros)
renice 5 -p 12345                    # muda a prioridade (nice) de um processo já rodando, pelo PID
uptime                                # mostra o "load average" — quantos processos, em média, disputavam a CPU nos últimos 1/5/15 min
```

> Um load average de `2.5` numa máquina de 4 núcleos significa que, em média, havia 2.5 processos competindo por CPU — abaixo do número de núcleos, geralmente confortável; muito acima, sinal de sobrecarga.

## 6. Concorrência, sincronização e deadlocks

**Concorrência** é quando múltiplos processos (ou threads) progridem no mesmo intervalo de tempo, disputando recursos compartilhados (CPU, memória, arquivos). Isso cria dois problemas clássicos:

- **Condição de corrida (race condition)**: dois processos escrevendo no mesmo arquivo ao mesmo tempo, sem coordenação, podem embaralhar ou perder dados — o resultado final depende de "quem chegou primeiro", o que é imprevisível.
- **Deadlock**: dois processos, cada um esperando um recurso que o outro está segurando, ficam travados para sempre — como dois carros num cruzamento estreito, cada um esperando o outro dar passagem primeiro.

O shell dá uma ferramenta simples de sincronização: `wait`, que pausa o script até que os processos em background terminem — evita que o script continue antes que o trabalho paralelo tenha acabado.

```bash
node tarefa-a.js &   # dispara em background...
node tarefa-b.js &   # ...e outra, em paralelo
wait                  # espera AMBAS terminarem antes de continuar o script
echo "as duas tarefas terminaram"
```

Sistemas operacionais reais evitam deadlock com mecanismos como *locks* (travas) e *semáforos* — fora do escopo deste módulo introdutório, mas o princípio é sempre o mesmo: coordenar quem acessa o quê, e em que ordem, para nunca deixar dois processos esperando um pelo outro indefinidamente.

## 7. Gerência de memória e memória virtual

Cada processo enxerga sua própria **memória virtual** — um espaço de endereços que parece exclusivo e contínuo, mesmo a RAM física estando fragmentada e compartilhada entre todos os processos. O kernel traduz esses endereços virtuais para endereços físicos reais, e pode usar disco como extensão da RAM (**swap**) quando a memória física acaba — mais lento, mas evita travar o sistema por completo.

```bash
free -h              # mostra memória RAM total/usada/livre e swap, em formato legível (-h = human-readable)
vmstat 1              # estatísticas de memória/CPU atualizadas a cada 1 segundo
```

Quando a memória (RAM + swap) se esgota completamente, o kernel do Linux aciona o **OOM Killer** ("Out Of Memory Killer"), que escolhe e mata à força um ou mais processos para liberar memória e manter o sistema respondendo — geralmente o processo que mais consome memória no momento.

## 8. Redirecionamento, pipes e chamadas de sistema

Todo processo nasce com três canais padrão: **stdin** (entrada), **stdout** (saída) e **stderr** (saída de erro) — por padrão, os três estão ligados ao terminal, mas o shell permite redirecioná-los:

```bash
node script.js > saida.txt     # redireciona stdout para um arquivo (sobrescreve)
node script.js >> saida.txt    # redireciona stdout, ANEXANDO ao final do arquivo
node script.js 2> erros.txt    # redireciona stderr (canal 2) para um arquivo
node script.js < entrada.txt   # usa o conteúdo do arquivo como stdin

ps aux | grep node | wc -l     # PIPE ("|"): a saída de um comando vira a entrada do próximo
                                 # aqui: lista processos → filtra os que têm "node" → conta quantas linhas
```

Por baixo de qualquer comando (ler um arquivo, criar um processo, abrir uma conexão de rede) existe uma **chamada de sistema** (*syscall*) — o pedido formal que o programa, rodando em modo usuário, faz ao kernel para executar algo em modo kernel. `open()`, `read()`, `write()`, `fork()` (cria um novo processo) e `exec()` (substitui o processo atual por um novo programa) são exemplos clássicos. O comando `strace` mostra, em tempo real, quais chamadas de sistema um programa está fazendo:

```bash
strace -c node -e "console.log(1)"   # -c resume quantas vezes cada syscall foi chamada e quanto tempo levou
```

## 9. Scripting básico em Bash

Um script Bash é um arquivo de texto com comandos, um por linha, que o shell executa em sequência — a mesma coisa que você digitaria no terminal, só que salva e repetível.

```bash
#!/bin/bash
# A primeira linha ("shebang") diz ao sistema qual interpretador usar para rodar o arquivo

NOME="mundo"                      # variável — sem espaços ao redor do "="
echo "Olá, $NOME!"                # "$NOME" interpola o valor da variável

if [ -f "config.json" ]; then     # -f testa se o caminho é um arquivo existente
  echo "Config encontrado"
else
  echo "Config não encontrado"
fi

for arquivo in *.js; do           # laço sobre todo arquivo .js na pasta atual
  echo "Processando $arquivo"
done

somar() {                          # função
  echo $(( $1 + $2 ))              # $1 e $2 são o primeiro e segundo argumento; $(( )) faz aritmética
}
resultado=$(somar 3 4)             # $( ) captura a saída do comando/função numa variável
echo "Resultado: $resultado"

echo "Código de saída do último comando: $?"   # $? guarda o exit code do comando anterior (0 = sucesso)
```

Para rodar: `chmod +x script.sh` (dar permissão de execução, seção 3) e depois `./script.sh` (o `./` indica "nesta pasta", já que por segurança o diretório atual normalmente não está no `PATH`).

## Resumo do módulo

- O shell (Bash) é a interface de linha de comando com o sistema operacional — todo comando é um programa que o kernel executa em modo usuário ou kernel.
- Sistema de arquivos: caminhos absolutos (`/...`) x relativos, permissões `rwx` para dono/grupo/outros (`chmod`).
- Processos têm PID, podem rodar em foreground ou background (`&`, `jobs`, `fg`), e são controlados com sinais (`kill`, `Ctrl+C`, `Ctrl+Z`).
- O escalonador de CPU decide qual processo roda em cada fatia de tempo, influenciável via prioridade (`nice`/`renice`).
- Concorrência sem coordenação gera condições de corrida e deadlocks; `wait` sincroniza processos em background no shell.
- Memória virtual isola processos da RAM física real; `free`/`vmstat` mostram uso de memória e swap.
- Redirecionamento (`>`, `>>`, `<`) e pipes (`|`) conectam a entrada/saída de comandos; toda operação sensível passa por uma chamada de sistema.
- Um script Bash automatiza sequências de comandos com variáveis, condicionais, laços e funções — a base para os pipelines de CI vistos em Engenharia de Software (módulo 06 e módulo 13).
