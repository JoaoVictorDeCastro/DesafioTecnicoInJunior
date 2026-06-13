//EXERCÍCIO 1 — Conversor de Moedas
function converteMoeda(valorReais) {
    //Pede o valor para o usuário em reais
    const valorReais = parseFloat(prompt("Digite o valor em reais (R$):"));

    //Verifica se o valor inserido é válido
    if (isNaN(valorReais) || valorReais < 0) {
        console.log("Valor inválido.");
        return;
    }

    //Inicializa as constantes com as taxas
    const TAXA_EURO = 6.10;
    const TAXA_DOLAR = 5.70;

    //Converte as moedas
    const emEuro = valorReais / TAXA_EURO;
    const emDolar = valorReais / TAXA_DOLAR;

    //Imprime o console
    console.log(`Valor em reais: R$ ${valorReais.toFixed(2)}`);
    console.log(`Valor em dólar: US$ ${emDolar.toFixed(2)}`);
    console.log(`Valor em euro: € ${emEuro.toFixed(2)}`);
}

//Chama a função
converteMoeda();
