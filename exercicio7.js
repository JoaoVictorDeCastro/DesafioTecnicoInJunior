//EXERCÍCIO 7 — Fila de atendimento
function filaAtendimento() {
    //Cria a fila vazia
    const fila = [];
    
    //Função que imprime o menu
    function exibirMenu() {
        //Verifica se a fila está vazia e imprime caso estiver
        let listaClientes = fila.length === 0
        ? "  (Nenhum cliente na fila)"
        : fila.map((nome, i) => `  ${i + 1}º ${nome}`).join("\n");
        
        //Imprime as opções no console
        console.log("\n========= CENTRAL DE ATENDIMENTO =========");
        console.log("Clientes na fila:");
        console.log(listaClientes);
        console.log("-------------------------------------------");
        console.log("1 - Novo Cliente");
        console.log("2 - Atender Cliente");
        console.log("3 - Sair");
        console.log("===========================================");
    }
    
    let ativo = true;
    while (ativo) {
        //Imprime as opções e recebe a resposta do usuário
        exibirMenu();
        const opcao = prompt("Escolha uma opção:");
        
        //Switch case de acordo com a opção escolhida
        switch (opcao) {
        case "1":
            //Adiciona um novo cliente a fila, verificando se o nome é válido
            const nome = prompt("Digite o nome do novo cliente:").trim();
            if (nome) {
            fila.push(nome);
            console.log(`Cliente "${nome}" adicionado à fila.`);
            } else {
            console.log("Nome inválido.");
            }
            break;
    
        case "2":
            //Atende o cliente ou informa se fila está vazia
            if (fila.length === 0) {
            console.log("A fila está vazia. Nenhum cliente para atender.");
            } else {
            const atendido = fila.shift();
            console.log(`Atendendo cliente: ${atendido}`);
            }
            break;
    
        case "3":
            //Finaliza o loop e encerra o programa
            console.log("Programa encerrado. Até logo!");
            ativo = false;
            break;
    
        default:
            //Caso a opção escolhida não exista
            console.log("Opção inválida. Tente novamente.");
        }
    }
}

//Chama a função
filaAtendimento();