// EXERCÍCIO 4 — Palíndromo
function palindromo() {
    //Recebe a frase do usuário
    const frase = prompt("Digite uma frase para verificar se é um palíndromo:");

    //Padroniza a resposta do usuário
    const normalizada = frase
        .toLowerCase()
        .split("")
        .filter(c => c !== " ")
        .join("");

    //Inverte a frase
    const invertida = normalizada.split("").reverse().join("");

    //Compara as frases e imprime no console
    if (normalizada === invertida) {
        console.log(`"${frase}" É um palíndromo!`);
    } else {
        console.log(`"${frase}" NÃO é um palíndromo.`);
    }
}

//Chama a função
palindromo();