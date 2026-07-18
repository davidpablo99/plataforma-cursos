# Exemplo 3 — Fluxograma: maior de dois números

Problema: dado dois números A e B, descobrir qual é o maior.

## Pseudocódigo

```
INÍCIO
  LER A
  LER B
  SE A > B ENTÃO
    ESCREVER "A é o maior"
  SENÃO
    SE B > A ENTÃO
      ESCREVER "B é o maior"
    SENÃO
      ESCREVER "A e B são iguais"
    FIM SE
  FIM SE
FIM
```

## Fluxograma (representação em texto)

```
        (Início)
            |
            v
     [ Ler A e B ]
            |
            v
       < A > B ? >
        /       \
      sim        não
       |           |
       v           v
[ "A é maior" ]  < B > A ? >
                  /        \
                sim         não
                 |            |
                 v            v
        [ "B é maior" ]  [ "A e B são iguais" ]
                 \            /
                  v          v
                   (Fim)
```

## Por que este exemplo importa

Mostra uma **decisão aninhada** (uma decisão dentro de outra) — o mesmo padrão que vira `else if` em JavaScript no módulo 03. Vale desenhar isso no quadro/Excalidraw durante a aula antes de mostrar a versão em código.
