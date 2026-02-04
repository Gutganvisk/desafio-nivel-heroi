let nome = "Gutganvisk"
let xp = 10001
let nivelHeroi = ["ferro", "bronze", "prata", "ouro", "platina", "ascendente", "imortal", "radiante"]

let limites = [1000, 2000, 5000, 7000, 8000, 9000, 10000]
let nivel = nivelHeroi[nivelHeroi.length - 1]


for (let i = 0; i < limites.length; i++) {
    if (xp <= limites[i]) {
        nivel = nivelHeroi[i]
        break
    }
}

console.log("O Herói de nome " + nome + " está no nível " + nivel)