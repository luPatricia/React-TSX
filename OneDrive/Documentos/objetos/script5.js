const carro = {
  marca: 'Toyota',
  modelo: 'Corolla',
  ano: 2022,
  modeloAntigo: 'Corolla XEi'
};
console.log("Obj original:", carro);
delete carro.modeloAntigo;
console.log("Novo obj:", carro);