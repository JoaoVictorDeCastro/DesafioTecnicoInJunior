// EXERCÍCIO 9 — Compactar texto
function compactarTexto(str) {
    //Caso a string seja vazia
    if (str.length === 0) return "";
    
    //Cria as variáveis utilizadas
    let resultado = "";
    let count = 1;
    
    //Compacta a string
    for (let i = 1; i <= str.length; i++) {
        if (i < str.length && str[i] === str[i - 1]) {
            count++;
        } else {
            resultado += str[i - 1] + count;
            count = 1;
        }
    }
    
    //Retorna o resultado
    return resultado;
}

//Chama a função 
console.log(compactarTexto("Joao Victor de Castro Pinto Faria"));