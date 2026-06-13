//EXERCÍCIO 2 — Bhaskara
function bhaskara() {
    //Recebe os coeficientes da equação de segundo grau
    const a = parseFloat(prompt("Digite o coeficiente a:"));
    const b = parseFloat(prompt("Digite o coeficiente b:"));
    const c = parseFloat(prompt("Digite o coeficiente c:"));
    
    //Verifica a condição de existência da equação de segundo grau
    if (a === 0) {
        console.log("O coeficiente 'a' não pode ser zero em uma equação quadrática.");
        return;
    }

    //Calcula o delta e imprime no console
    const delta = b ** 2 - 4 * a * c;
    console.log(`Δ = ${delta}`);

    //Calcula as raízes, imprime quantas raízes são e informa o usuário no console.
    if (delta > 0) {
        const x1 = (-b + Math.sqrt(delta)) / (2 * a);
        const x2 = (-b - Math.sqrt(delta)) / (2 * a);
        console.log(`Duas raízes reais e distintas:`);
        console.log(`x1 = ${x1.toFixed(4)}`);
        console.log(`x2 = ${x2.toFixed(4)}`);
    } else if (delta === 0) {
        const x = -b / (2 * a);
        console.log(`Raiz dupla: x = ${x.toFixed(4)}`);
    } else {
        console.log("A equação não possui raízes reais (Δ < 0).");
    }
}

//CHama a função
bhaskara();