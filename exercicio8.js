// EXERCÍCIO 8 — Consumo de aparelhos
function analisarConsumo(consumos) {
    //Recebe o limite máximo de consumo
    const limite = parseFloat(prompt("Digite o limite máximo de consumo para a categoria 'Econômico' (kWh):"));
    
    //Verifica se o limite é válido
    if (isNaN(limite)) {
        console.log("Limite inválido.");
        return [];
    }
    
    //Mapeia os consumos recebidos na chamada da função
    const classificacoes = consumos.map((consumo, index) => {
        let categoria;
        
        //Verifica a categoria baseado no consumo x limite
        if (consumo < limite) {
            categoria = "Econômico";
        } else if (consumo === limite) {
            categoria = "No Limite";
        } else {
            categoria = "Acha que é sócio da Enel";
        }
        
        //Imprime o resultado no console
        console.log(`Aparelho ${index + 1}: ${categoria}`);
        return categoria;
    });
    
    //Retorna as classificações
    return classificacoes;
}
 
//Chama a funçõ
console.log(analisarConsumo([30, 100, 200, 100, 50]));