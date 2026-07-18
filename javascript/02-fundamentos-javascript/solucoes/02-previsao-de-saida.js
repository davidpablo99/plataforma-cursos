// Solução 02 — Preveja a saída (gabarito comentado)

console.log(typeof null);        // "object"    -> pegadinha histórica do JS, decore isso
console.log(typeof undefined);   // "undefined"
console.log(5 == "5");           // true        -> "==" converte tipo antes de comparar
console.log(5 === "5");          // false       -> "===" NÃO converte, e number != string
console.log("2" + 2);            // "22"        -> "+" com string concatena
console.log("2" - 2);            // 0           -> "-" converte "2" para número
console.log(Boolean(""));        // false       -> string vazia é falsy
console.log(Boolean("0"));       // true        -> string "0" TEM um caractere, é truthy
console.log(Boolean([]));        // true        -> array vazio é truthy (objeto sempre é truthy)
console.log(null == undefined);  // true        -> "==" trata os dois como "vazio"
console.log(null === undefined); // false       -> tipos diferentes (object vs undefined)

// Se você errou "0" ou [] sendo truthy, ou null == undefined sendo true,
// releia teoria.md seção 7 e 8 — são os dois pontos que mais geram bug de iniciante.
