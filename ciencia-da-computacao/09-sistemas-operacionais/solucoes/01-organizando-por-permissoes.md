# Solução 01 — Organizando um projeto por permissões

```bash
mkdir meu-projeto
cd meu-projeto

mkdir src logs
touch src/deploy.sh
echo "iniciando aplicação" > logs/app.log

chmod u+x src/deploy.sh   # forma simbólica: adiciona SÓ execução para o dono (u), mantém o resto como estava
chmod 600 logs/app.log     # forma numérica: 6 = rw- para o dono, 0 = --- para grupo, 0 = --- para outros

ls -la src
ls -la logs
```

## Ponto-chave da aula

- `chmod u+x` é **incremental**: só adiciona o bit de execução ao dono, sem tocar nos bits de grupo/outros que já existiam (por isso é a escolha certa quando o pedido é "acrescente isso, mantenha o resto").
- `chmod 600` é **absoluto**: define os 3 grupos de permissão do zero, ignorando o que existia antes — por isso é a escolha certa quando o pedido é "só o dono, mais ninguém" (não dá pra expressar isso de forma incremental sem saber o estado anterior).
- Depois do `chmod 600`, `ls -la logs/app.log` deve mostrar `-rw-------`: só os 3 primeiros bits (dono) ligados, os outros 6 desligados.
