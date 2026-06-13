//EXERCÍCIO 3 — Fatorial
function fatorial() {
    //Cria um controlador para garantir que o programa só para quando o usuário pedir    
    let continuar = true;

    while (continuar) {
        //Recebe o inteiro que o fatorial será calculado
        let entrada = prompt("Digite um número inteiro positivo para calcular o fatorial:");
        const numero = Number(entrada);

        //Verifica se o inteiro inserido é válido 
        if (!Number.isInteger(numero) || numero < 0) {
            console.log("Entrada inválida. Digite um número inteiro positivo.");
            continue;
        }

        //Calcula o fatorial
        let fatorial = 1n; // BigInt para suportar números grandes
        for (let i = 2n; i <= BigInt(numero); i++) {
            fatorial *= i;
        }

        //Imprime o resultado no console
        console.log(`${numero}! = ${fatorial}`);

        //Pergunta se o usuário deseja calcular outro fatorial
        let resposta = prompt("Deseja calcular o fatorial de outro número? (S/N)").trim().toUpperCase();

        //Finaliza se a resposta for N e repete o loop se a resposta for S
        if (resposta === "N") {
            continuar = false;
            console.log("Programa encerrado.");
        } else if (resposta !== "S") {
            console.log("Resposta inválida. Encerrando o programa.");
            continuar = false;
        }
    }
}

//Chama a função
fatorial();