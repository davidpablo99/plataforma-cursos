# Exercício 02 — Aplicando debounce no filtro de lista 🔴

## Enunciado

Pegue o exercício "filtro de lista em tempo real" do módulo 11 (solução 02) e modifique-o para que a filtragem só rode 300ms depois que o usuário **parar** de digitar, usando a função `debounce` deste módulo — em vez de filtrar a cada tecla.

Adicione também um `console.count("filtragens executadas")` dentro da função de filtro, para comprovar, digitando uma palavra de 6 letras rapidamente, que a filtragem real roda **uma vez**, não seis.

## Dica

O listener do evento `input` continua sendo chamado a cada tecla — o que muda é que, em vez de filtrar diretamente dentro dele, você chama uma versão "debounced" da função de filtro (`debounce(filtrarLista, 300)`), criada **uma única vez** fora do listener (não a cada chamada, senão o debounce nunca "acumula" corretamente).
