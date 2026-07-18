// Exemplo 3 — Trabalhando com datas

const agora = new Date();
console.log(agora);

const dataEspecifica = new Date(2026, 6, 17); // mês 6 = julho (começa em 0!)
console.log(dataEspecifica);

console.log(agora.getFullYear());
console.log(agora.getMonth()); // 0-11
console.log(agora.getDate());  // 1-31
console.log(agora.getDay());   // 0=domingo ... 6=sábado

console.log(agora.toLocaleDateString("pt-BR"));
console.log(
  agora.toLocaleDateString("pt-BR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
);

const inicio = new Date(2026, 0, 1);
const fim = new Date(2026, 11, 31);
const diferencaEmDias = (fim - inicio) / (1000 * 60 * 60 * 24);
console.log(`Diferença: ${diferencaEmDias} dias`);

// Rode com: node 03-datas.js
