const curso = {
  titulo: "JavaScript Intermediário",
  estudantes: [
    { nome: "Ana", progresso: 85 },
    { nome: "Carlos", progresso: 40 },
    { nome: "Juliana", progresso: 72 },
    { nome: "Pedro", progresso: 60 }
  ],

  gerarRelatorio: function (){
      let total = 0;

      for(let estudante of this.estudantes){
        const situacao = estudante.progresso >= 70 ? "Aprovado" : "Em andamento";
         console.log(`O Aluno: ${estudante.nome}|Progresso: ${estudante.progresso}| Situação: ${situacao}`);
         total+= estudante.progresso;
      }

      const media = (total / this.estudantes.length).toFixed(2);
      console.log(`\nTotal de estudantes: ${this.estudantes.length}`);
    console.log(`Média geral da turma: ${media}%`);
        
  }
};



curso.gerarRelatorio();