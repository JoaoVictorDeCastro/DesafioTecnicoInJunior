// EXERCÍCIO 10 — Gerenciador de times
//Cria uma constante de times vazia
const time = [];

//Função para adicionar jogadores
function adicionarJogador(nome, idade, posicao, pontuacao) {
    //Adiciona o jogador e imprime uma confirmação
    const jogador = { nome, idade, posicao, pontuacao };
    time.push(jogador);
    console.log(`Jogador "${nome}" adicionado ao time.`);
}

//Busca jogadores baseado na sua posição
function buscarPorPosicao(posicao) {
    //Filtra os jogadores da posição escolhida
    const encontrados = time.filter(
        j => j.posicao.toLowerCase() === posicao.toLowerCase()
    );
    
    //Imprime no console o resultado (Ou o jogador, ou a ausência dele)
    if (encontrados.length === 0) {
        console.log(`Nenhum jogador encontrado na posição "${posicao}".`);
    } else {
        console.log(`Jogadores na posição "${posicao}":`);
        encontrados.forEach(j =>
        console.log(`  - ${j.nome} | Idade: ${j.idade} | Pontuação: ${j.pontuacao}`)
        );
    }
    
    //Retorna o jogadores encontrados
    return encontrados;
}
 
//Lista os todos os jogadores de um time
function listarTime() {
    //Retorna e informa caso o time não tenha jogadores cadastrados
    if (time.length === 0) {
        console.log("Nenhum jogador cadastrado.");
        return;
    }
    //Imprime no console todas as informações de todos os jogadores de determinado time
    console.log("=== Time Completo ===");
    time.forEach(j =>
        console.log(`Nome: ${j.nome} | Idade: ${j.idade} | Posição: ${j.posicao} | Pontuação: ${j.pontuacao}`)
    );
}

//Calcula a pontuação média de um time
function calcularPontuacaoMedia() {
    //Retorna zero, caso o time esteja vazio
    if (time.length === 0) {
        console.log("Nenhum jogador cadastrado.");
        return 0;
    }
    //Calcula a média somando todos as pontuações e dividindo pelo número de jogadores
    const total = time.reduce((soma, j) => soma + j.pontuacao, 0);
    const media = total / time.length;
    
    //Imprime no console e retorna o resultado
    console.log(`Pontuação média do time: ${media.toFixed(2)}`);
    return media;
}

//Função principal
function gerenciadorTimes() {
    let ativo = true;
    
    while (ativo) {
        //Imprime o menu no console
        console.log("\n======== GERENCIADOR DE TIME ========");
        console.log("1 - Adicionar jogador");
        console.log("2 - Buscar por posição");
        console.log("3 - Listar time");
        console.log("4 - Calcular pontuação média");
        console.log("5 - Sair");
        console.log("=====================================");
        
        //Recebe a opção escolhida pelo usuárii
        const opcao = prompt("Escolha uma opção:");
    
        switch (opcao) {
            //Adiciona um jogador ao time
            case "1":
                //Recebe as infos do jogador
                const nome = prompt("Nome do jogador:");
                const idade = parseInt(prompt("Idade:"));
                const posicao = prompt("Posição:");
                const pontuacao = parseFloat(prompt("Pontuação:"));

                //Verifica se são dados válidos e adiciona ao time 
                if (!nome || isNaN(idade) || !posicao || isNaN(pontuacao)) {
                    console.log("Dados inválidos. Tente novamente.");
                } else {
                    adicionarJogador(nome, idade, posicao, pontuacao);
                }
                break;
            
            //Busca por posição
            case "2":
                //Recebe a posição e chama a função
                const pos = prompt("Digite a posição que deseja buscar:");
                buscarPorPosicao(pos);
                break;
            
            //Lista o time
            case "3":
                listarTime();
                break;
        
            //Calcula a pontuação média do time
            case "4":
                calcularPontuacaoMedia();
                break;
                
            //Finaliza o programa
            case "5":
                console.log("Saindo... Até logo!");
                ativo = false;
                break;
                
            //Verifica se a opção escolhida é válida
            default:
                console.log("Opção inválida. Tente novamente.");
            }
    }
}
 
//Chama a função
gerenciadorTimes();