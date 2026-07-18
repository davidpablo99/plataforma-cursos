// Solução 01 — Processando números
//
// Raciocínio: cada item da lista tem um método dedicado — resista à tentação
// de resolver tudo com um "for" só. Separar em map/filter/reduce deixa cada
// operação isolada, testável e fácil de reordenar ou remover sem afetar as
// outras (o mesmo princípio de "cada parte faz uma coisa" do módulo 01).

const numeros = [4, 8, 15, 16, 23, 42];

const dobrados = numeros.map((numero) => numero * 2);
const maioresQue10 = numeros.filter((numero) => numero > 10);
const soma = numeros.reduce((acumulador, numero) => acumulador + numero, 0);
const media = soma / numeros.length;

console.log("dobrados:", dobrados);
console.log("maioresQue10:", maioresQue10);
console.log("soma:", soma);
console.log("media:", media);
