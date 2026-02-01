const maquina = {
  nome: 'Trator',
  funcionamento: 'Ativo',
  exibirStatus: function(){
    if(this.funcionamento == 'Ativo'){
        console.log(`A máquina ${this.nome} está em funcionamento.`);
    } else {
      console.log(`A máquina ${this.nome} está parada.`);
    }
  }
};

maquina.exibirStatus()