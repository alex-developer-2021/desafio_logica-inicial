// Desafio 1 - Lógica de Proigramação - DIO/BLIP]
// Criando as Variáveis
let nomeHeroi = "Alex";
let experienciaXp = 78856;
let nivelHeroi;

// Criando a condição de análise do XP e Nível do Herói
switch (true) {
    case experienciaXp <= 1000:
        nivelHeroi = "Ferro";
        break;
    case experienciaXp > 1000 && experienciaXp <= 2000:
        nivelHeroi = "Bronze";
        break;
    case experienciaXp > 2000 && experienciaXp <= 5000:
        nivelHeroi = "Prata";
        break;
    case experienciaXp > 5000 && experienciaXp <= 7000:
        nivelHeroi = "Ouro";
        break;
    case experienciaXp > 7000 && experienciaXp <= 8000:
        nivelHeroi = "Platina";
        break;
    case experienciaXp > 8000 && experienciaXp <= 9000:
        nivelHeroi = "Ascendente";
        break;
    case experienciaXp > 9000 && experienciaXp <= 10000:
        nivelHeroi = "Imortal";
        break;
    case experienciaXp > 10000:
        nivelHeroi = "Radiante";
        break;
}

console.log("O Herói de nome " + nomeHeroi + " está no nível de " + nivelHeroi);
