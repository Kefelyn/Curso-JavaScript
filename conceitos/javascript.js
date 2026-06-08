//array vazio para guardar as tarefas adicionadas
let tarefas = []

function adicionarTarefa() {

    //guarda o campo input na variavel
    const inputTarefa = document.getElementById("inputTarefa");
    //pega o valor do campo input e guarda na variavel
    let tarefa = inputTarefa.value.trim();
    //guarda um valor tipo texto na constante
    const mensagem = document.getElementById("mensagem");

    //se o campo input estiver vazio, mostra a mensagem de aviso
    if (tarefa === "") {
        let aviso = "É necessário escrever uma tarefa.";
        mensagem.textContent = aviso;
        mensagem.style.color = "#A34743";
        //se não estiver vazio, executa o resto dos códigos
    } else {
        //imprime a "mensagem" da variavel mensagem
        let mensagemSucesso = "Tarefa adicionada com sucesso!";
        mensagem.textContent = mensagemSucesso;
        mensagem.style.color = "#28A745";

        tarefas.push(tarefa)
        renderizarTarefas();
        limparTudo();
    }

    //após digitar o valor no campo input e adicionar tarefa. ele volta a ser um campo vazio
    inputTarefa.value = "";
}

function renderizarTarefas() {
    //pega a tag ul através do id e coloca na variavel 
    const listaTarefas = document.getElementById("listaTarefas");

    listaTarefas.innerHTML = ""
    for (let i = 0; i < tarefas.length; i++) {
        //cria tags li para novas tarefas
        let novaTarefa = document.createElement("li");
        //coloca o valor do campo input na tag li criada
        novaTarefa.textContent = tarefas[i]

        let botaoEditar = document.createElement("button");
        botaoEditar.className = "editar";
        botaoEditar.textContent = "Editar";
        botaoEditar.onclick = () => editarTarefa(i);

        let botaoRemover = document.createElement("button");
        botaoRemover.className = "remover";
        botaoRemover.textContent = "Remover";
        botaoRemover.onclick = () => removerTarefa(i);

        //adiciona o botao editar na tag li criada 
        novaTarefa.appendChild(botaoEditar);
        //adiciona o botao remover na tag li criada 
        novaTarefa.appendChild(botaoRemover);
        //adiciona as tags li criadas na tag pai ul 
        listaTarefas.appendChild(novaTarefa);
    }

    limparTudo();
}

function editarTarefa(i) {
    let tarefaEditada = prompt("Edite a tarefa:");

    if (tarefaEditada.trim() !== "") {
        tarefas[i] = tarefaEditada;

        mensagem.textContent = "Tarefa editada com sucesso!";
        renderizarTarefas();
    }

}

function removerTarefa(i) {
    tarefas.splice(i, 1)

    mensagem.textContent = "";
    renderizarTarefas();
}

function limparTudo() {
    const botao = document.getElementById("botaoLimpar");

    if (tarefas.length > 0){
        botao.style.display = "inline-block";
    } else {
        botao.style.display = "none";
    }

}

function limparLista() {
    tarefas.length = 0;
    mensagem.textContent = "";
    renderizarTarefas();
}
