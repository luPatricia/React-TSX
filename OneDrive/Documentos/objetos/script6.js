const dispositivos = [
   {
    nome: "Iphone16",
    status: "ativo"
   },

   {
    nome: "Iphone14",
    status: "inativo"
   },

   {
    nome: "SamsungS25",
    status: "ativo"
   }
];

for (const dispositivo of dispositivos) {
    console.log(`Dispositivo: ${dispositivo.nome} | Status: ${dispositivo.status}`);
}