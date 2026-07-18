// Solução 01 — arquivo principal, consumindo os dois módulos
//
// Raciocínio: "principal.js" não sabe (nem precisa saber) COMO senhaEhValida
// ou formatarPreco funcionam por dentro — ele só importa e usa. Essa
// separação (quem USA vs quem IMPLEMENTA) é a base de projetos organizados,
// aprofundada no curso de Engenharia de Software (Arquitetura de Software).

import { senhaEhValida } from "./validacoes.js";
import { formatarPreco } from "./formatacao.js";

console.log(senhaEhValida("abc123de")); // true
console.log(formatarPreco(1234.5));     // "R$ 1.234,50"
