// Solução 02 — Herança: formas geométricas
//
// Raciocínio: FormaGeometrica define um "contrato" (todo mundo que estender
// ela tem um método area()), mas com um valor padrão inofensivo (0). Cada
// subclasse sobrescreve area() com a fórmula específica — isso é
// polimorfismo: o mesmo nome de método (area) se comporta de forma diferente
// dependendo do tipo real do objeto, e o código que percorre o array nem
// precisa saber qual é qual.

class FormaGeometrica {
  area() {
    return 0;
  }
}

class Retangulo extends FormaGeometrica {
  constructor(largura, altura) {
    super();
    this.largura = largura;
    this.altura = altura;
  }

  area() {
    return this.largura * this.altura;
  }
}

class Circulo extends FormaGeometrica {
  constructor(raio) {
    super();
    this.raio = raio;
  }

  area() {
    return Math.PI * this.raio ** 2;
  }
}

const formas = [new Retangulo(10, 5), new Circulo(5)];

formas.forEach((forma) => {
  console.log(`${forma.constructor.name}: área = ${forma.area()}`);
});
// Retangulo: área = 50
// Circulo: área = 78.53981633974483
