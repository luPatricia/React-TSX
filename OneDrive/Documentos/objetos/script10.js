const manutencao = {
  jan: 2,
  fev: 0,
  mar: 5,
  abr: 4,
  mai: 0,
  jun: 7
};

let contDiasParados = 0;
let mesesComParadas = 0;

for (let mes in manutencao){
  const dias = manutencao[mes];
  contDiasParados+= dias;

  if(dias>0){
    mesesComParadas++;
  }
}
console.log(`Total de dias parados: ${contDiasParados}`);
console.log(`Meses com manutenção registrada: ${mesesComParadas}`);


if (contDiasParados > 20) {
  console.log("Status: Atenção! Acima do limite anual.");
} else {
  console.log("Status: Dentro do limite anual");
}

