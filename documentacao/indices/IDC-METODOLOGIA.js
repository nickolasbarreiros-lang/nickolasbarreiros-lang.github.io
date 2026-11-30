// IDC 3.2 — Índice de Dificuldade de Cultivo
//
// Documento de referência: IDC-3.2-METODOLOGIA.txt
// IDC = (soma(nota × peso) - 100) / 4, com notas de 1 a 5.
// Arredondar ao inteiro mais próximo (0,5 para cima) antes de classificar.
//
// O índice mede DIFICULDADE; as estrelas de cultivo medem FACILIDADE:
// 0–14   Muito fácil    ★★★★★
// 15–28  Fácil          ★★★★☆
// 29–40  Moderada       ★★★☆☆
// 41–89  Difícil        ★★☆☆☆
// 90–100 Muito difícil  ★☆☆☆☆
//
// Pesos:
// Temperatura 15%; Rega 15%; Umidade 10%; Ventilação 10%;
// Luminosidade 10%; Raízes/substrato 10%; Sazonalidade/repouso 10%;
// Exigência para florescer 20%.

export const idcMetodologia = {
  versao: "IDC 3.2 — selo por facilidade",
  pesos: {
    temperatura: 15, rega: 15, umidade: 10, ventilacao: 10,
    luminosidade: 10, raizesSubstrato: 10, sazonalidade: 10, floracao: 20
  },
  formula: "(soma(nota × peso) - 100) / 4",
  arredondamento: "inteiro mais próximo, 0,5 para cima",
  faixas: [
    {min:0,max:14,nivel:"Muito fácil"},
    {min:15,max:28,nivel:"Fácil"},
    {min:29,max:40,nivel:"Moderada"},
    {min:41,max:89,nivel:"Difícil"},
    {min:90,max:100,nivel:"Muito difícil"}
  ],
  seloCultivo: [
    {min:0,max:14,estrelas:5},
    {min:15,max:28,estrelas:4},
    {min:29,max:40,estrelas:3},
    {min:41,max:89,estrelas:2},
    {min:90,max:100,estrelas:1}
  ]
};
