let saldoVitorias = 294
let saldoDerrotas = 248
let saldo = saldoVitorias - saldoDerrotas
var i = 0
const nivel = [
    { nome: "Ferro", limite: 10 },
    { nome: "Bronze", limite: 20 },
    { nome: "Prata", limite: 50 },
    { nome: "Ouro", limite: 80 },
    { nome: "Diamante", limite: 90 },
    { nome: "Lendário", limite: 100 },
    { nome: "Imortal", limite: Infinity }
]


function calcularRank() {
    for (let i = 0; i < nivel.length; i++) {
        if (saldo < nivel[i].limite) {
            return nivel[i].nome
        }
    }
}

const rank = calcularRank()
console.log(`O herói tem de saldo de ${saldo} e está no nível ${rank}`)